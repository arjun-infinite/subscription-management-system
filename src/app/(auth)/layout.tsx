import Link from "next/link";
import { Sparkles } from "lucide-react";

/**
 * Auth layout — a focused, distraction-free canvas for the sign-in, sign-up and
 * password recovery screens. It intentionally omits the application shell so
 * unauthenticated visitors never see internal navigation.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex h-16 items-center px-4 sm:px-6 lg:px-8">
        <Link href="/login" className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold leading-tight tracking-tight text-foreground">
              Brightloop
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
              Subscription management
            </span>
          </span>
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 pb-16 pt-6 sm:px-6">
        <div className="w-full max-w-md">{children}</div>
      </main>

      <footer className="px-4 pb-6 text-center text-xs text-muted-foreground">
        Brightloop — manage the full subscription lifecycle.
      </footer>
    </div>
  );
}
