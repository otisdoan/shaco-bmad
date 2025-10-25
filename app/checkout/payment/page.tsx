"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";

export default function PaymentPage() {
  const router = useRouter();
  const { items, getTotalPrice, isLoading } = useCart();
  const [user, setUser] = useState<any>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Payment fields
  const [paymentMethod, setPaymentMethod] = useState("payos");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [payosQr, setPayosQr] = useState<string | null>(null);
  const [payosCheckoutUrl, setPayosCheckoutUrl] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login?redirect=/checkout/payment");
        return;
      }

      setUser(session.user);
      setCheckingAuth(false);
    };

    checkAuth();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      // Create order first
      const orderResponse = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            product_id: item.product_id,
            quantity: item.quantity,
            size: item.size,
            color: item.color,
            price: item.product?.student_price || item.product?.price || 0,
            product_name: item.product?.name || "Product",
          })),
          total: getTotalPrice() + getTotalPrice() * 0.1,
        }),
      });

      if (!orderResponse.ok) {
        throw new Error("Failed to create order");
      }

      const order = await orderResponse.json();

      // If using PayOS, create payment link
      if (paymentMethod === "payos") {
        const payosResponse = await fetch("/api/payos/create-link", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderCode: order.id,
            amount: total,
            description: `Shoca Order #${order.id}`,
            items: items.map((item) => ({
              name: item.product?.name || "Product",
              quantity: item.quantity,
              price: item.product?.student_price || item.product?.price || 0,
            })),
          }),
        });

        const payosData = await payosResponse.json();
        console.log("PayOS Response in frontend:", payosData);

        // Check if PayOS API returned success
        if (payosData.code !== "00" && payosData.code !== undefined) {
          console.error("PayOS error:", payosData);
          throw new Error(
            payosData.desc ||
              payosData.error ||
              "Failed to create PayOS payment link"
          );
        }

        // Check if we have QR code data
        if (payosData.data?.qrCode) {
          setPayosQr(payosData.data.qrCode);
          setPayosCheckoutUrl(payosData.data.checkoutUrl);
        } else {
          console.error("PayOS data error - no QR code:", payosData);
          throw new Error(
            payosData.desc || payosData.error || "No payment QR code received"
          );
        }
      } else {
        // Other payment methods - redirect to confirmation
        router.push(`/checkout/confirm?orderId=${order.id}`);
      }
    } catch (err) {
      console.error("Payment error:", err);
      setError("Failed to process payment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (checkingAuth || isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (items.length === 0) {
    router.push("/cart");
    return null;
  }

  const subtotal = getTotalPrice();
  const shipping = 0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const steps = ["Cart", "Shipping", "Payment", "Confirm"];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold ${
                    index <= 2
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {index + 1}
                </div>
                <span
                  className={`ml-2 text-sm font-medium ${
                    index <= 2 ? "text-indigo-600" : "text-gray-600"
                  }`}
                >
                  {step}
                </span>
                {index < steps.length - 1 && (
                  <div className="w-16 h-0.5 bg-gray-300 mx-2"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Payment Information
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">
                  Select Payment Method
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Payment Method Selection */}
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-indigo-500 transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3 text-indigo-600"
                    />
                    <div className="flex items-center">
                      <svg
                        className="w-8 h-8 text-gray-600 mr-3"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
                      </svg>
                      <span className="font-medium">Credit/Debit Card</span>
                    </div>
                  </label>

                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-indigo-500 transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="payos"
                      checked={paymentMethod === "payos"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3 text-indigo-600"
                    />
                    <div className="flex items-center">
                      <svg
                        className="w-8 h-8 text-indigo-600 mr-3"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 12h8m-4-4v8"
                        />
                      </svg>
                      <span className="font-medium">PayOS</span>
                      <span className="ml-2 px-2 py-1 text-xs bg-indigo-100 text-indigo-700 rounded">
                        Recommended
                      </span>
                    </div>
                  </label>
                </div>

                {/* PayOS QR Code */}
                {paymentMethod === "payos" && payosQr && (
                  <div className="bg-white border-2 border-indigo-200 rounded-lg p-6">
                    <div className="text-center mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Scan QR Code to Pay
                      </h3>
                      <p className="text-sm text-gray-600">
                        Use your banking app to scan and complete payment
                      </p>
                    </div>
                    <div className="flex justify-center mb-4">
                      <img
                        src={payosQr}
                        alt="PayOS QR Code"
                        className="w-64 h-64 border-2 border-gray-200 rounded-lg"
                      />
                    </div>
                    <div className="space-y-2 text-center">
                      <a
                        href={payosCheckoutUrl || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                      >
                        Or Pay Online
                      </a>
                      <p className="text-xs text-gray-500">
                        After payment, you will be redirected to confirmation
                        page
                      </p>
                    </div>
                  </div>
                )}

                {/* PayOS Info (before payment) */}
                {paymentMethod === "payos" && !payosQr && (
                  <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <svg
                        className="w-5 h-5 text-indigo-600 mr-2 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <p className="text-sm text-indigo-700">
                        Click the payment button to generate QR code for mobile
                        banking or pay online.
                      </p>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                    {error}
                  </div>
                )}

                {/* Payment Button - only show if no QR code */}
                {!payosQr && (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-indigo-600 text-white rounded-lg font-semibold text-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
                  >
                    {isSubmitting
                      ? "Processing..."
                      : `Pay $${total.toFixed(2)}`}
                  </button>
                )}
              </form>
            </div>

            <Link
              href="/checkout/shipping"
              className="mt-4 inline-block text-indigo-600 hover:text-indigo-700 text-sm"
            >
              ← Back to Shipping
            </Link>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Order Summary
              </h2>

              {/* Items List */}
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 text-sm"
                  >
                    <div className="w-12 h-12 bg-gray-100 rounded flex-shrink-0">
                      {item.product?.image_url && (
                        <img
                          src={item.product.image_url}
                          alt={item.product.name}
                          className="w-full h-full object-cover rounded"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">
                        {item.product?.name}
                      </p>
                      <p className="text-gray-600">
                        $
                        {(
                          item.product?.student_price ||
                          item.product?.price ||
                          0
                        ).toFixed(2)}{" "}
                        × {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
