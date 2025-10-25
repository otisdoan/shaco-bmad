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
    const webhookData = await request.json();

    if (
      !process.env.PAYOS_CLIENT_ID ||
      !process.env.PAYOS_API_KEY ||
      !process.env.PAYOS_CHECKSUM_KEY
    ) {
      console.error("PayOS not configured");
      return NextResponse.json(
        { error: "PayOS not configured" },
        { status: 500 }
      );
    }

    // Verify webhook data
    const payos = await getPayOS();
    let verifiedData;
    try {
      verifiedData = await payos.webhooks.verify(webhookData);
      console.log("Webhook verified successfully:", verifiedData);
    } catch (error) {
      console.error("Invalid webhook signature:", error);
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    // Check if payment was successful
    if (verifiedData.code === "00" || webhookData.code === "00") {
      const orderCode = verifiedData?.orderCode || webhookData.data?.orderCode;
      console.log("Payment successful:", orderCode);

      const supabase = await createClient();

      // Update order status
      const { error } = await supabase
        .from("orders")
        .update({
          status: "confirmed",
          payment_status: "paid",
          payment_method: "payos",
        })
        .eq("order_number", orderCode.toString());

      if (error) {
        console.error("Error updating order:", error);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in PayOS webhook:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
