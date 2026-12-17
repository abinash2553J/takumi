"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Show, SignInButton, SignUpButton, UserButton, useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { PlanButton } from "@/components/PlanButton";

// Shared across every route (root layout). The landing page gets minimal section anchors and a direct
// path into the workspace; inside the app, the logo leads to the dashboard.
export function SiteHeader() {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();
  const isLandingPage = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-white/[0.07] bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[1120px] items-center justify-between px-6 md:px-10">
        <Link
          href={isSignedIn && !isLandingPage ? "/dashboard" : "/"}
          onClick={closeMenu}
          className="flex items-center text-[1.35rem] font-semibold tracking-[-0.065em] text-foreground transition-opacity duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-85"
        >
          takumi.
        </Link>

        {isLandingPage && (
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] p-1 md:flex"
          >
            <Link
              href="#product"
              className="rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-[color,background-color,transform] duration-150 ease-[var(--ease-out)] active:motion-safe:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.06] [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
            >
              Product
            </Link>
            <Link
              href="#support"
              className="rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-[color,background-color,transform] duration-150 ease-[var(--ease-out)] active:motion-safe:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.06] [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
            >
              Support
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-2.5">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                Sign in
              </Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button size="sm">Start a workspace</Button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            {isLandingPage ? (
              <Button asChild size="sm">
                <Link href="/dashboard">Open dashboard</Link>
              </Button>
            ) : (
              <PlanButton />
            )}
            <UserButton />
          </Show>

          {isLandingPage && (
            <button
              type="button"
              className="flex size-9 items-center justify-center rounded-full border border-white/10 text-foreground transition-[transform,background-color] duration-150 ease-[var(--ease-out)] motion-reduce:transition-colors active:motion-safe:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.06] md:hidden"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="flex w-3.5 flex-col gap-1.5" aria-hidden="true">
                <span
                  className={`h-px w-full bg-current transition-transform duration-180 ease-[var(--ease-out)] motion-reduce:transition-none ${
                    menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-px w-full bg-current transition-transform duration-180 ease-[var(--ease-out)] motion-reduce:transition-none ${
                    menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Asymmetric enter/exit timing: 220ms responsive ease-out enter, 150ms crisp exit; scales from 0.98, never 0 */}
      {isLandingPage && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen || undefined}
          className={`absolute inset-x-0 top-full grid origin-top gap-1 border-b border-white/10 bg-background/95 p-3 shadow-2xl backdrop-blur-xl transition-[transform,opacity] ease-[var(--ease-out)] motion-reduce:transition-opacity md:hidden ${
            menuOpen
              ? "translate-y-0 scale-100 opacity-100 duration-220"
              : "pointer-events-none opacity-0 duration-150 motion-safe:-translate-y-1 motion-safe:scale-[0.98]"
          }`}
        >
          <Link
            href="#product"
            onClick={closeMenu}
            className="rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors active:bg-white/[0.06] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.06] [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
          >
            Product
          </Link>
          <Link
            href="#support"
            onClick={closeMenu}
            className="rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors active:bg-white/[0.06] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.06] [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
          >
            Support Takumi
          </Link>
        </nav>
      )}
    </header>
  );
}
