import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const error = requestUrl.searchParams.get("error");
  const errorDescription = requestUrl.searchParams.get("error_description");
  const next = requestUrl.searchParams.get("next") ?? "/";

  console.log("Auth callback received:", {
    code: !!code,
    error,
    errorDescription,
  });

  // If there's an error from the auth provider, redirect to error page
  if (error) {
    const errorUrl = new URL("/auth/error", request.url);
    errorUrl.searchParams.set("error", error);
    if (errorDescription) {
      errorUrl.searchParams.set("error_description", errorDescription);
    }
    return NextResponse.redirect(errorUrl);
  }

  if (code) {
    try {
      const supabase = await createClient();
      const { data, error: exchangeError } =
        await supabase.auth.exchangeCodeForSession(code);

      console.log("Exchange result:", {
        hasSession: !!data?.session,
        error: exchangeError?.message,
      });

      if (!exchangeError && data.session) {
        return NextResponse.redirect(new URL(next, request.url));
      }

      // If exchange failed, redirect to error page
      const errorUrl = new URL("/auth/error", request.url);
      errorUrl.searchParams.set(
        "error",
        exchangeError?.message || "verification_failed"
      );
      errorUrl.searchParams.set(
        "error_description",
        "Failed to verify your email. The link may have expired."
      );
      return NextResponse.redirect(errorUrl);
    } catch (err) {
      console.error("Callback error:", err);
      const errorUrl = new URL("/auth/error", request.url);
      errorUrl.searchParams.set("error", "unexpected_error");
      errorUrl.searchParams.set(
        "error_description",
        "An unexpected error occurred. Please try again."
      );
      return NextResponse.redirect(errorUrl);
    }
  }

  // No code provided
  const errorUrl = new URL("/auth/error", request.url);
  errorUrl.searchParams.set("error", "missing_code");
  errorUrl.searchParams.set(
    "error_description",
    "No verification code was provided."
  );
  return NextResponse.redirect(errorUrl);
}
