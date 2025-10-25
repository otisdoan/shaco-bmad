"use client";

import { useState } from "react";
import { useCart } from "./CartContext";

interface ProductVariant {
  id: string;
  variant_type: string;
  variant_value: string;
  stock_quantity?: number;
}

interface Product {
  id: string;
  name: string;
  price: number;
  student_price?: number;
  stock_quantity?: number;
}

interface ProductVariantsProps {
  product: Product;
  sizes: ProductVariant[];
  colors: ProductVariant[];
  outOfStock: boolean;
}

export function ProductVariants({
  product,
  sizes,
  colors,
  outOfStock,
}: ProductVariantsProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const { addItem } = useCart();

  const handleAddToCart = async () => {
    setIsAdding(true);
    try {
      await addItem(product.id, quantity, {
        size: selectedSize || null,
        color: selectedColor || null,
      });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      alert("Failed to add item to cart. Please try again.");
      console.error("Error adding to cart:", error);
    } finally {
      setIsAdding(false);
    }
  };

  const maxQuantity = selectedSize
    ? sizes.find((s) => s.variant_value === selectedSize)?.stock_quantity ||
      product.stock_quantity ||
      0
    : product.stock_quantity || 0;

  return (
    <div className="space-y-6">
      {/* Size Selector */}
      {sizes.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Size
          </label>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size.id}
                onClick={() => setSelectedSize(size.variant_value)}
                disabled={size.stock_quantity === 0}
                className={`px-4 py-2 border-2 rounded-lg font-medium transition-colors ${
                  selectedSize === size.variant_value
                    ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                    : "border-gray-300 hover:border-gray-400"
                } ${
                  size.stock_quantity === 0
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                {size.variant_value}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Color Selector */}
      {colors.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Color
          </label>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <button
                key={color.id}
                onClick={() => setSelectedColor(color.variant_value)}
                disabled={color.stock_quantity === 0}
                className={`px-4 py-2 border-2 rounded-lg font-medium transition-colors ${
                  selectedColor === color.variant_value
                    ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                    : "border-gray-300 hover:border-gray-400"
                } ${
                  color.stock_quantity === 0
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                {color.variant_value}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity Selector */}
      {!outOfStock && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quantity
          </label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
            >
              -
            </button>
            <span className="text-lg font-medium w-12 text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
              className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
            >
              +
            </button>
          </div>
        </div>
      )}

      {/* Success Message */}
      {showSuccess && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <span className="font-medium">Added to cart successfully!</span>
        </div>
      )}

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={
          outOfStock || (!sizes.length && maxQuantity === 0) || isAdding
        }
        className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
          outOfStock || (!sizes.length && maxQuantity === 0)
            ? "bg-gray-400"
            : "bg-indigo-600 hover:bg-indigo-700"
        }`}
      >
        {isAdding ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Adding...
          </span>
        ) : outOfStock ? (
          "Out of Stock"
        ) : sizes.length > 0 && !selectedSize ? (
          "Please Select Size"
        ) : (
          "Add to Cart"
        )}
      </button>
    </div>
  );
}
