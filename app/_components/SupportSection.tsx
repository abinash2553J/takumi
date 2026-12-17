"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { ArrowRight, Check, Coffee } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FREE_FEATURES } from "../_data/landing";

type RazorpaySuccessResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayFailureResponse = {
  error?: { description?: string; reason?: string };
};

type RazorpayInstance = {
  open: () => void;
  on: (event: "payment.failed", handler: (response: RazorpayFailureResponse) => void) => void;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

const COFFEE_TIERS = [
  { label: "₹49", amount: 49, note: "A quick cutting chai for a late-night build" },
  { label: "₹99", amount: 99, note: "One coffee to fuel canvas & agent polish" },
  { label: "₹199", amount: 199, note: "Two coffees to help keep Takumi free" },
  { label: "Custom", amount: null, note: "Any amount from ₹1 to ₹50,000" },
] as const;

export function SupportSection() {
  const [selectedIndex, setSelectedIndex] = useState(1); // Default ₹99
  const [customInr, setCustomInr] = useState("50");
  const [status, setStatus] = useState<"idle" | "loading" | "thanked">("idle");
  const [blurTransition, setBlurTransition] = useState(false);
  const customInputRef = useRef<HTMLInputElement>(null);

  const isCustom = selectedIndex === 3;
  const activeAmountInr = isCustom
    ? Math.round(Number(customInr) || 0)
    : (COFFEE_TIERS[selectedIndex].amount ?? 99);
  const amountPaise = activeAmountInr * 100;
  const isAmountValid =
    Number.isInteger(amountPaise) && amountPaise >= 100 && amountPaise <= 5_000_000;

  const swapStatus = useCallback((next: "idle" | "loading" | "thanked") => {
    setBlurTransition(true);
    window.setTimeout(() => {
      setStatus(next);
      setBlurTransition(false);
    }, 95);
  }, []);

  const handleSelectTier = (index: number) => {
    setSelectedIndex(index);
    if (status === "thanked") setStatus("idle");
    if (index === 3) {
      window.requestAnimationFrame(() => customInputRef.current?.focus());
    }
  };

  const handleSupport = async () => {
    if (!isAmountValid || status === "loading") return;

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!keyId) {
      toast.error("Razorpay public key is not configured.");
      return;
    }

    if (!window.Razorpay) {
      toast.error("Razorpay Checkout is still loading. Please try again in a moment.");
      return;
    }

    swapStatus("loading");

    try {
      const orderRes = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amountPaise,
          currency: "INR",
          receipt: `coffee_${Date.now()}`,
        }),
      });

      const order = (await orderRes.json()) as {
        order_id?: string;
        amount?: number;
        currency?: string;
        error?: string;
      };

      if (!orderRes.ok || !order.order_id) {
        swapStatus("idle");
        toast.error(order.error ?? "Unable to create order.");
        return;
      }

      const rzp = new window.Razorpay({
        key: keyId,
        amount: order.amount,
        currency: order.currency ?? "INR",
        name: "Takumi",
        description: "Buy the developer a coffee",
        order_id: order.order_id,
        theme: { color: "#e5993c" },
        modal: {
          ondismiss: () => {
            swapStatus("idle");
            toast("Checkout cancelled.");
          },
        },
        handler: async (response: RazorpaySuccessResponse) => {
          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = (await verifyRes.json()) as {
              verified?: boolean;
              error?: string;
            };

            if (!verifyRes.ok || !verifyData.verified) {
              swapStatus("idle");
              toast.error(verifyData.error ?? "Payment signature verification failed.");
              return;
            }

            swapStatus("thanked");
            toast.success("Payment verified — thank you for supporting Takumi!");
          } catch {
            swapStatus("idle");
            toast.error("Could not verify payment signature.");
          }
        },
      });

      rzp.on("payment.failed", (failure) => {
        swapStatus("idle");
        toast.error(
          failure.error?.description ?? "Payment failed. No charge was completed."
        );
      });

      rzp.open();
    } catch {
      swapStatus("idle");
      toast.error("Network error while starting checkout.");
    }
  };

  const leftClip = `${selectedIndex * 25}%`;
  const rightClip = `${(3 - selectedIndex) * 25}%`;

  const buttonLabel =
    status === "loading"
      ? "Opening Razorpay…"
      : status === "thanked"
        ? "Thank you for the coffee"
        : isAmountValid
          ? `Buy a coffee · ₹${activeAmountInr.toLocaleString("en-IN")}`
          : "Enter ₹1 or more";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      {/* Left: Free workspace */}
      <article className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141518] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-9 lg:col-span-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Workspace
            </span>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-foreground/80">
              Open source · GPL-3.0
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-2.5">
            <span className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-[2.75rem]">
              ₹0
            </span>
            <span className="text-sm text-muted-foreground">free to use</span>
          </div>

          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
            Every core surface included out of the box for solo builders and collaborative teams.
          </p>

          <ul className="mt-7 space-y-3 border-t border-white/[0.07] pt-6">
            {FREE_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm leading-6 text-foreground/88">
                <Check className="mt-1 size-4 shrink-0 text-primary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-2">
          <Button asChild size="lg" variant="outline" className="h-11 w-full gap-2 text-sm">
            <Link href="/sign-up">
              Start a workspace <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </article>

      {/* Right: Voluntary Razorpay Buy Me a Coffee */}
      <article className="flex flex-col justify-between rounded-2xl border border-primary/25 bg-[linear-gradient(180deg,rgba(229,153,60,0.055)_0%,rgba(20,21,24,0.95)_48%)] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-9 lg:col-span-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
              <Coffee className="size-3.5" aria-hidden="true" />
              Buy me a coffee
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              One-time · Razorpay
            </span>
          </div>

          <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
            Support independent craft.
          </h3>

          <p className="mt-2.5 max-w-md text-sm leading-6 text-muted-foreground">
            Takumi has no paywall on your ideas. If it saves you an afternoon of diagramming or
            spec writing, fuel the next release with a coffee.
          </p>

          <div className="mt-7 rounded-xl border border-white/[0.08] bg-black/35 p-1">
            <div className="relative grid grid-cols-4" role="radiogroup" aria-label="Coffee amount">
              {COFFEE_TIERS.map((tier, index) => (
                <button
                  key={tier.label}
                  type="button"
                  role="radio"
                  aria-checked={selectedIndex === index}
                  onClick={() => handleSelectTier(index)}
                  className="h-9 rounded-lg font-mono text-xs font-medium text-muted-foreground transition-[transform,color] duration-150 ease-[var(--ease-out)] outline-none focus-visible:ring-2 focus-visible:ring-ring/60 active:motion-safe:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
                >
                  {tier.label}
                </button>
              ))}

              <div
                aria-hidden="true"
                style={{
                  clipPath: `inset(0 ${rightClip} 0 ${leftClip} round 8px)`,
                }}
                className="pointer-events-none absolute inset-0 grid grid-cols-4 bg-primary text-primary-foreground shadow-sm transition-[clip-path] duration-200 ease-[var(--ease-out)] select-none motion-reduce:transition-none"
              >
                {COFFEE_TIERS.map((tier) => (
                  <span
                    key={tier.label}
                    className="flex h-9 items-center justify-center font-mono text-xs font-semibold"
                  >
                    {tier.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex min-h-11 items-center">
            {isCustom ? (
              <label className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 px-3.5 py-2 text-sm focus-within:border-primary/50">
                <span className="font-mono text-xs text-muted-foreground">Amount (INR)</span>
                <span className="flex items-center gap-1 font-mono text-sm text-foreground">
                  <span className="text-muted-foreground">₹</span>
                  <input
                    ref={customInputRef}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={50000}
                    step={10}
                    value={customInr}
                    onChange={(e) => {
                      setCustomInr(e.target.value);
                      if (status === "thanked") setStatus("idle");
                    }}
                    className="w-24 bg-transparent text-right font-mono text-sm text-foreground outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    aria-label="Custom coffee amount in INR"
                  />
                </span>
              </label>
            ) : (
              <p className="text-xs leading-5 text-muted-foreground">
                {COFFEE_TIERS[selectedIndex].note}
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 pt-2">
          <Button
            type="button"
            size="lg"
            disabled={!isAmountValid || status === "loading"}
            onClick={handleSupport}
            className="h-11 w-full text-sm"
          >
            <span
              className={`inline-flex items-center gap-2 transition-[filter,opacity] duration-180 ease-out motion-reduce:transition-opacity ${
                blurTransition ? "opacity-65 blur-[2px]" : "opacity-100 blur-0"
              }`}
            >
              <Coffee className="size-4" aria-hidden="true" />
              <span>{buttonLabel}</span>
            </span>
          </Button>
          <p className="mt-2.5 text-center font-mono text-[11px] text-muted-foreground/75">
            UPI, cards &amp; netbanking · Secured by Razorpay
          </p>
        </div>
      </article>
    </div>
  );
}
