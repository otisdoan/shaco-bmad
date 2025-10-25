import { createClient } from "@/lib/supabase/server";
import { ProductCard } from "@/components/ProductCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Suspense } from "react";
import Link from "next/link";

interface PageProps {
  searchParams: {
    q?: string;
  };
}

export const revalidate = 60;

async function SearchResults({ query }: { query: string }) {
  const supabase = await createClient();

  // Search products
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

  // Search by category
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

  // Merge and deduplicate
  const allProducts = [...(products || []), ...categoryProducts];
  const uniqueProducts = Array.from(
    new Map(allProducts.map((p) => [p.id, p])).values()
  );

  const productsWithImages = uniqueProducts.map((product: any) => ({
    ...product,
    image_url: product.product_images?.[0]?.image_url,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: `Search: "${query}"` },
          ]}
        />
      </div>

      {/* Search Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Search Results for "{query}"
        </h1>
        <p className="mt-2 text-gray-600">
          Found {uniqueProducts.length} product
          {uniqueProducts.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Results */}
      {uniqueProducts.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-12 h-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            No products found
          </h2>
          <p className="text-gray-600 mb-6">
            Try adjusting your search terms or browse our categories
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/categories"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {productsWithImages.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default async function SearchPage({ searchParams }: PageProps) {
  const query = searchParams.q || "";

  if (!query) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Search Products
          </h1>
          <p className="text-gray-600">Enter a search term to find products</p>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<div>Loading search results...</div>}>
      <SearchResults query={query} />
    </Suspense>
  );
}
