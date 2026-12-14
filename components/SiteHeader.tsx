"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Show, SignInButton, SignUpButton, UserButton, OrganizationSwitcher, useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { PlanButton } from "@/components/PlanButton";

// Shared across every route (root layout). The landing page gets its section links and a way into
// the app; inside the app, the logo leads home to the dashboard and the plan button takes its place.
export function SiteHeader() {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();
  const isLandingPage = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-20 flex h-18 items-center justify-between border-b border-white/6 bg-background/75 px-6 backdrop-blur-xl md:px-10">
      <Link
        href={isSignedIn && !isLandingPage ? "/dashboard" : "/"}
        onClick={closeMenu}
        className="flex items-center text-[1.4rem] font-semibold tracking-[-0.07em] text-foreground"
      >
        takumi.
      </Link>
      {isLandingPage && (
        <nav aria-label="Main navigation" className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/[0.03] p-1 md:flex">
          <Link href="#product" className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground">Product</Link>
          <Link href="#how-it-works" className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground">How it works</Link>
          <Link href="#pricing" className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground">Pricing</Link>
        </nav>
      )}
      <div className="flex items-center gap-3">
        {/* <Show> swaps branches once Clerk resolves the session, so the header reflects real auth state */}
        {/* Modal mode opens Clerk's form over the page; /sign-in and /sign-up stay for redirects. */}
        <Show when="signed-out">
          <SignInButton mode="modal">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex">Sign in</Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button size="sm">Start free</Button>
          </SignUpButton>
        </Show>
        <Show when="signed-in">
          {/* Membership-optional: hidePersonal=false lets a solo user stay on their personal
              account instead of being forced to create/join an org. */}
          <OrganizationSwitcher afterCreateOrganizationUrl="/dashboard" afterSelectOrganizationUrl="/dashboard" />
          {isLandingPage ? (
            <Button asChild size="sm">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          ) : (
            <PlanButton />
          )}
          <UserButton />
        </Show>
        {isLandingPage && (
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full border border-white/10 text-foreground transition-colors hover:bg-white/[0.06] active:scale-[0.97] md:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
          </button>
        )}
      </div>
      {isLandingPage && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`${menuOpen ? "grid" : "hidden"} absolute inset-x-0 top-full gap-1 border-b border-white/10 bg-background/95 p-4 shadow-xl backdrop-blur-xl md:hidden`}
        >
          <Link href="#product" onClick={closeMenu} className="rounded-xl px-4 py-3 text-sm text-muted-foreground hover:bg-white/[0.06] hover:text-foreground">Product</Link>
          <Link href="#how-it-works" onClick={closeMenu} className="rounded-xl px-4 py-3 text-sm text-muted-foreground hover:bg-white/[0.06] hover:text-foreground">How it works</Link>
          <Link href="#pricing" onClick={closeMenu} className="rounded-xl px-4 py-3 text-sm text-muted-foreground hover:bg-white/[0.06] hover:text-foreground">Pricing</Link>
        </nav>
      )}
    </header>
  );
}