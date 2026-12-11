import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

/**
 * Next.js 16 Proxy (formerly middleware).
 *
 * - Refreshes the Supabase session cookies on every request.
 * - Redirects unauthenticated users away from protected routes.
 * - Sends authenticated users away from the auth pages to their home route.
 * - Enforces role separation between the internal dashboard (admin/staff) and
 *   the customer portal, and restricts `/admin/*` to admins.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  // If Supabase is not configured yet, let the app handle rendering.
  if (!supabaseUrl || !supabaseKey) {
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isForgotPassword = pathname === "/forgot-password";
  const isResetPassword = pathname === "/reset-password";
  const isCallback = pathname.startsWith("/auth/callback");

  // The auth callback handles its own session and redirects.
  if (isCallback) {
    return response;
  }

  // --- Unauthenticated users -------------------------------------------------
  if (!user) {
    if (isAuthPage || isForgotPassword || isResetPassword) {
      return response;
    }
    return redirectWithCookies(new URL("/login", request.url), response);
  }

  // --- Authenticated users ---------------------------------------------------
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  const role = profile?.role ?? "customer";
  const homePath = role === "customer" ? "/portal" : "/";

  // Signed-in users should not see the auth screens.
  if (isAuthPage || isForgotPassword) {
    return redirectWithCookies(new URL(homePath, request.url), response);
  }

  // The reset-password page is valid while the recovery session is active.
  if (isResetPassword) {
    return response;
  }

  const isPortal = pathname === "/portal" || pathname.startsWith("/portal/");
  const isAdminArea = pathname === "/admin" || pathname.startsWith("/admin/");

  // Customers may only use the portal.
  if (role === "customer" && !isPortal) {
    return redirectWithCookies(new URL("/portal", request.url), response);
  }

  // Staff and admins use the internal application, not the customer portal.
  if (role !== "customer" && isPortal) {
    return redirectWithCookies(new URL("/", request.url), response);
  }

  // Admin-only areas.
  if (isAdminArea && role !== "admin") {
    return redirectWithCookies(new URL("/", request.url), response);
  }

  return response;
}

function redirectWithCookies(url: URL, response: NextResponse) {
  const redirectResponse = NextResponse.redirect(url);
  response.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });
  return redirectResponse;
}

export const config = {
  matcher: [
    /*
     * Run on every request except Next.js internals and common static files.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|txt|xml|woff|woff2|ttf|otf)$).*)",
  ],
};
