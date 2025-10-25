import { createClient } from "@/lib/supabase/client";
import { NextResponse } from "next/server";
import { randomBytes } from "crypto";

export async function POST(request: Request) {
  try {
    const { email, userId } = await request.json();

    if (!email || !userId) {
      return NextResponse.json(
        { error: "Email and user ID are required" },
        { status: 400 }
      );
    }

    // Validate .edu email
    const eduRegex = /^[^\s@]+@[^\s@]+\.edu$/i;
    if (!eduRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid .edu email address" },
        { status: 400 }
      );
    }

    // Generate verification token
    const token = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    const supabase = createClient();

    // Store verification token in database
    const { error: dbError } = await supabase
      .from("student_verifications")
      .insert({
        user_id: userId,
        email,
        token,
        expires_at: expiresAt.toISOString(),
        verified: false,
      });

    if (dbError) {
      console.error("Database error:", dbError);
      return NextResponse.json(
        { error: "Failed to create verification request" },
        { status: 500 }
      );
    }

    // Send verification email
    const verificationUrl = `${
      process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
    }/api/auth/verify-student/confirm?token=${token}`;

    // TODO: Implement email sending service (Resend, SendGrid, etc.)
    console.log("Verification email should be sent to:", email);
    console.log("Verification URL:", verificationUrl);

    return NextResponse.json({
      message: "Verification email sent successfully",
    });
  } catch (error) {
    console.error("Error in verify-student API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
