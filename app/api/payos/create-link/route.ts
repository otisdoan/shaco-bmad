import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Using dynamic import for PayOS to avoid build issues
const getPayOS = async () => {
  const { PayOS } = await import("@payos/node");
  return new PayOS({
    clientId: process.env.PAYOS_CLIENT_ID!,
    apiKey: process.env.PAYOS_API_KEY!,
    checksumKey: process.env.PAYOS_CHECKSUM_KEY!,
  });
};

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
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
    const { amount, description, orderCode, items } = body;

    if (
      !process.env.PAYOS_CLIENT_ID ||
      !process.env.PAYOS_API_KEY ||
      !process.env.PAYOS_CHECKSUM_KEY
    ) {
      return NextResponse.json(
        { error: "PayOS credentials not configured" },
        { status: 500 }
      );
    }

    // Generate a unique numeric order code (PayOS requires integer < 999999)
    // Use timestamp + random number to ensure uniqueness
    const numericOrderCode =
      Math.floor(Date.now() / 1000) + Math.floor(Math.random() * 1000);
    const amountInVND = Math.round(amount); // Amount is already in VND

    // Format items for PayOS
    const formattedItems = items.map((item: any, index: number) => ({
      name: item.name || `Sản phẩm ${index + 1}`,
      quantity: item.quantity || 1,
      price: Math.round(item.price || 0), // Already in VND
    }));

    // Get base URL - use env or fallback to localhost
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // Create payment data
    // PayOS requires description to be max 25 characters
    const shortDescription = (description || "Shoca Purchase").substring(0, 25);

    const paymentData = {
      orderCode: numericOrderCode,
      amount: amountInVND,
      description: shortDescription,
      items: formattedItems,
      cancelUrl: `${baseUrl}/checkout/payment`,
      returnUrl: `${baseUrl}/checkout/confirm?orderCode=${numericOrderCode}`,
    };

    console.log("PayOS Request Data:", JSON.stringify(paymentData, null, 2));

    if (
      !process.env.PAYOS_CLIENT_ID ||
      !process.env.PAYOS_API_KEY ||
      !process.env.PAYOS_CHECKSUM_KEY
    ) {
      return NextResponse.json(
        { error: "PayOS not configured" },
        { status: 500 }
      );
    }

    // Create PayOS payment link using SDK
    const payos = await getPayOS();
    const paymentLink = await payos.paymentRequests.create(paymentData);

    console.log("PayOS Response:", paymentLink);

    // Return QR code and checkout URL
    return NextResponse.json({
      code: "00",
      desc: "Success",
      data: {
        qrCode: paymentLink.qrCode,
        checkoutUrl: paymentLink.checkoutUrl,
      },
    });
  } catch (error) {
    console.error("Error creating PayOS link:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
