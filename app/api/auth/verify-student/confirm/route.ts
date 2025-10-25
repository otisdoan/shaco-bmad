import { createClient } from "@/lib/supabase/client";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const token = requestUrl.searchParams.get("token");

  if (!token) {
    return NextResponse.redirect(
      new URL("/auth/error?type=invalid-token", request.url)
    );
  }

  try {
    const supabase = createClient();

    // Find verification record
    const { data: verification, error: findError } = await supabase
      .from("student_verifications")
      .select("*")
      .eq("token", token)
      .single();

    if (findError || !verification) {
      return NextResponse.redirect(
        new URL("/auth/error?type=invalid-token", request.url)
      );
    }

    // Check if already verified
    if (verification.verified) {
      return NextResponse.redirect(
        new URL("/auth/error?type=already-verified", request.url)
      );
    }

    // Check if token expired
    if (new Date(verification.expires_at) < new Date()) {
      return NextResponse.redirect(
        new URL("/auth/error?type=expired-token", request.url)
      );
    }

    // Get current user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user || user.id !== verification.user_id) {
      return NextResponse.redirect(
        new URL("/auth/error?type=unauthorized", request.url)
      );
    }

    // Update user profile with student status
    const { error: updateError } = await supabase
      .from("profiles")
      .update({ student_verified: true, verified_at: new Date().toISOString() })
      .eq("id", user.id);

    if (updateError) {
      console.error("Error updating profile:", updateError);
      return NextResponse.redirect(
        new URL("/auth/error?type=update-failed", request.url)
      );
    }

    // Mark verification as complete
    await supabase
      .from("student_verifications")
      .update({ verified: true })
      .eq("token", token);

    return NextResponse.redirect(
      new URL("/auth/verify-student/success", request.url)
    );
  } catch (error) {
    console.error("Error in verify-student confirm:", error);
    return NextResponse.redirect(
      new URL("/auth/error?type=server-error", request.url)
    );
  }
}
