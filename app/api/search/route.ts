import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");

  if (!query || query.trim() === "") {
    return NextResponse.json({ products: [], count: 0 });
  }

  try {
    const supabase = await createClient();

    // Search products by name, description, or category
    // Using PostgreSQL ILIKE for case-insensitive search
    const { data: products, error } = await supabase
      .from("products")
      .select(
        `
        *,
        product_images(id, image_url, alt_text, display_order),
        categories(id, name, slug)
      `
      )
      .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
      .eq("is_active", true)
      .limit(100);

    if (error) {
      console.error("Search error:", error);
      return NextResponse.json(
        { error: "Failed to search products" },
        { status: 500 }
      );
    }

    // Also search by category name
    const { data: categories } = await supabase
      .from("categories")
      .select("id, name")
      .ilike("name", `%${query}%`);

    let categoryProducts: any[] = [];
    if (categories && categories.length > 0) {
      const categoryIds = categories.map((cat) => cat.id);
      const { data: productsByCategory } = await supabase
        .from("products")
        .select(
          `
          *,
          product_images(id, image_url, alt_text, display_order),
          categories(id, name, slug)
        `
        )
        .in("category_id", categoryIds)
        .eq("is_active", true)
        .limit(100);

      if (productsByCategory) {
        categoryProducts = productsByCategory;
      }
    }

    // Merge and deduplicate results
    const allProducts = [...(products || []), ...categoryProducts];
    const uniqueProducts = Array.from(
      new Map(allProducts.map((p) => [p.id, p])).values()
    );

    return NextResponse.json({
      products: uniqueProducts,
      count: uniqueProducts.length,
    });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
