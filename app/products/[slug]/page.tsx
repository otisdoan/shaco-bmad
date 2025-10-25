import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ProductImageGallery } from "@/components/ProductImageGallery";
import { ProductVariants } from "@/components/ProductVariants";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { formatVND } from "@/lib/utils/currency";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const revalidate = 60;

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  console.log("Fetching product with slug:", slug);

  // Fetch product with related data
  const { data: product, error } = await supabase
    .from("products")
    .select(
      `
      *,
      product_images(id, image_url, alt_text, display_order),
      product_variants(id, variant_type, variant_value, stock_quantity),
      categories(id, name, slug)
    `
    )
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error) {
    console.error("Error fetching product:", error);
    notFound();
  }

  if (!product) {
    console.log("No product found for slug:", slug);
    notFound();
  }

  console.log("Product found:", product.name);

  // Get product images
  const images = product.product_images || [];
  const variants = product.product_variants || [];

  // Get sizes and colors from variants
  const sizes = variants.filter((v: any) => v.variant_type === "size");
  const colors = variants.filter((v: any) => v.variant_type === "color");

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Categories", href: "/categories" },
              {
                label: product.categories?.name || "Category",
                href: product.categories
                  ? `/categories/${product.categories.slug}`
                  : "#",
              },
              { label: product.name },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Left: Product Images */}
          <div>
            <ProductImageGallery images={images} productName={product.name} />
          </div>

          {/* Right: Product Info */}
          <div className="bg-white">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mb-6 border-b border-gray-200 pb-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-5xl font-bold text-gray-900">
                    {formatVND(product.price)}
                  </span>
                  {product.student_price && (
                    <span className="text-lg text-gray-500 line-through">
                      {formatVND(product.price)}
                    </span>
                  )}
                </div>
                {product.student_price && (
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 text-purple-700 px-4 py-2 rounded-lg max-w-fit">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z" />
                    </svg>
                    <span className="font-semibold">
                      Giá sinh viên: {formatVND(product.student_price)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            {product.description && (
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
                  Description
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {/* Stock Status */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              {product.stock_quantity > 0 ? (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                  <svg
                    className="w-6 h-6 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <span className="font-semibold block">In Stock</span>
                    <span className="text-sm">
                      {product.stock_quantity} units available
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  <svg
                    className="w-6 h-6 shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-semibold">Out of Stock</span>
                </div>
              )}
            </div>

            {/* Product Variants */}
            <div className="mb-6">
              <ProductVariants
                product={product}
                sizes={sizes}
                colors={colors}
                outOfStock={product.stock_quantity === 0}
              />
            </div>

            {/* Additional Info */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Product Information
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700">Category:</span>
                  <span className="text-gray-600">
                    {product.categories?.name || "N/A"}
                  </span>
                </div>
                {product.stock_quantity !== undefined && (
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">Stock:</span>
                    <span className="text-gray-600">
                      {product.stock_quantity} units
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Back to Products Link */}
        <div className="border-t border-gray-200 pt-8">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Products
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
