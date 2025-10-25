import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const supabase = await createClient();

    // Get current user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ items: [] });
    }

    // Fetch cart items with product details
    const { data: cartItems, error } = await supabase
      .from("cart_items")
      .select(
        `
        id,
        product_id,
        quantity,
        size,
        color,
        product:products!product_id (
          id,
          name,
          slug,
          price,
          student_price,
          stock_quantity,
          product_images:product_images!inner(id, image_url, alt_text, display_order)
        )
      `
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching cart:", error);
      return NextResponse.json(
        { error: "Failed to fetch cart" },
        { status: 500 }
      );
    }

    // Transform data to include first image
    const items = cartItems?.map((item: any) => ({
      id: item.id,
      product_id: item.product_id,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
      product: item.product
        ? {
            ...item.product,
            image_url:
              item.product.product_images?.[0]?.image_url ||
              "/placeholder-image.jpg",
          }
        : null,
    }));

    return NextResponse.json({ items: items || [] });
  } catch (error) {
    console.error("Error in cart GET:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    // Get current user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { product_id, quantity = 1, size, color } = body;

    if (!product_id) {
      return NextResponse.json(
        { error: "Product ID is required" },
        { status: 400 }
      );
    }

    // Check if product exists and is in stock
    const { data: product, error: productError } = await supabase
      .from("products")
      .select("id, name, stock_quantity")
      .eq("id", product_id)
      .eq("is_active", true)
      .single();

    if (productError || !product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    if (product.stock_quantity < quantity) {
      return NextResponse.json(
        { error: "Insufficient stock" },
        { status: 400 }
      );
    }

    // Check if item already exists in cart
    const { data: existingItem } = await supabase
      .from("cart_items")
      .select("id, quantity")
      .eq("user_id", user.id)
      .eq("product_id", product_id)
      .eq("size", size || null)
      .eq("color", color || null)
      .single();

    if (existingItem) {
      // Update quantity
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > product.stock_quantity) {
        return NextResponse.json(
          { error: "Insufficient stock" },
          { status: 400 }
        );
      }

      const { error: updateError } = await supabase
        .from("cart_items")
        .update({ quantity: newQuantity })
        .eq("id", existingItem.id);

      if (updateError) {
        console.error("Error updating cart item:", updateError);
        return NextResponse.json(
          { error: "Failed to update cart" },
          { status: 500 }
        );
      }
    } else {
      // Insert new item
      const { error: insertError } = await supabase.from("cart_items").insert({
        user_id: user.id,
        product_id,
        quantity,
        size: size || null,
        color: color || null,
      });

      if (insertError) {
        console.error("Error adding to cart:", insertError);
        return NextResponse.json(
          { error: "Failed to add to cart" },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in cart POST:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
