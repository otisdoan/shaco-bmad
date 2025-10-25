import { createClient } from "@/lib/supabase/server";
import { ProductCard } from "@/components/ProductCard";
import { Pagination } from "@/components/Pagination";
import { Breadcrumb } from "@/components/Breadcrumb";
import { notFound } from "next/navigation";

interface PageProps {
  params: {
    slug: string;
  };
  searchParams: {
    page?: string;
  };
}

const PRODUCTS_PER_PAGE = 24;

export const revalidate = 60; // Revalidate every 60 seconds

export default async function CategoryPage({
  params,
  searchParams,
}: PageProps) {
  const supabase = await createClient();
  const currentPage = Number(searchParams.page) || 1;
  const offset = (currentPage - 1) * PRODUCTS_PER_PAGE;

  // Fetch category
  const { data: category, error: categoryError } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", params.slug)
    .single();

  if (categoryError || !category) {
    notFound();
  }

  // Fetch products in this category
  const { data: products, error: productsError } = await supabase
    .from("products")
    .select(
      `
      *,
      product_images(id, image_url, alt_text, display_order)
    `
    )
    .eq("category_id", category.id)
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .range(offset, offset + PRODUCTS_PER_PAGE - 1);

  // Get total count for pagination
  const { count } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })
    .eq("category_id", category.id)
    .eq("is_active", true);

  const totalPages = Math.ceil((count || 0) / PRODUCTS_PER_PAGE);

  if (productsError) {
    console.error("Error fetching products:", productsError);
  }

  // Transform products to include first image
  const productsWithImages = products?.map((product: any) => ({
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
            { label: "Categories", href: "/categories" },
            { label: category.name },
          ]}
        />
      </div>

      {/* Category Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{category.name}</h1>
        {category.description && (
          <p className="mt-2 text-gray-600">{category.description}</p>
        )}
      </div>

      {/* Products Grid */}
      {!productsWithImages || productsWithImages.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No products found in this category.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {productsWithImages.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              basePath={`/categories/${params.slug}`}
            />
          )}
        </>
      )}
    </div>
  );
}
