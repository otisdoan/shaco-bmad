import Link from "next/link";
import { SearchBar } from "@/components/SearchBar";
import { ProductCard } from "@/components/ProductCard";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";

export const revalidate = 60;

export default async function Home() {
  const supabase = await createClient();

  // Fetch featured products
  const { data: featuredProducts } = await supabase
    .from("products")
    .select(
      `
      *,
      product_images(id, image_url, alt_text, display_order)
    `
    )
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(8);

  // Fetch categories
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .limit(6);

  const productsWithImages = featuredProducts?.map((product: any) => ({
    ...product,
    image_url: product.product_images?.[0]?.image_url,
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Fashion for Students
            </h1>
            <p className="text-xl mb-8 text-indigo-100">
              Discover trendy clothing at student-friendly prices
            </p>
            <div className="max-w-md mx-auto">
              <SearchBar />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      {categories && categories.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Shop by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category: any) => (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="group bg-gray-50 rounded-lg p-6 text-center hover:bg-indigo-50 transition-colors"
                >
                  <div className="text-4xl font-bold text-gray-400 group-hover:text-indigo-600 mb-2">
                    {category.name.charAt(0)}
                  </div>
                  <div className="font-semibold text-gray-900 group-hover:text-indigo-600">
                    {category.name}
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/categories"
                className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                View All Categories
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {productsWithImages && productsWithImages.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Featured Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productsWithImages.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/categories"
                className="inline-block px-6 py-3 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors"
              >
                View All Products
              </Link>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
