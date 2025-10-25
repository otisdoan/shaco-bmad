import Image from "next/image";
import Link from "next/link";
import { formatVND } from "@/lib/utils/currency";

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  student_price?: number;
  stock_quantity?: number;
  image_url?: string;
}

interface ProductCardProps {
  product: Product;
  showStudentPrice?: boolean;
}

export function ProductCard({
  product,
  showStudentPrice = false,
}: ProductCardProps) {
  const displayPrice =
    showStudentPrice && product.student_price
      ? product.student_price
      : product.price;

  const isOutOfStock =
    product.stock_quantity !== undefined && product.stock_quantity === 0;

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-200">
        {/* Product Image */}
        <div className="aspect-square bg-gray-100 relative overflow-hidden">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-200"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg
                className="w-12 h-12"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}

          {/* Stock Badge */}
          {isOutOfStock && (
            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
              Out of Stock
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* Pricing */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              {formatVND(displayPrice)}
            </span>
            {showStudentPrice &&
              product.student_price &&
              product.student_price < product.price && (
                <>
                  <span className="text-sm text-gray-500 line-through">
                    {formatVND(product.price)}
                  </span>
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                    Student Price
                  </span>
                </>
              )}
          </div>
        </div>
      </div>
    </Link>
  );
}
