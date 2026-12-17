import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GeminiLogo } from "@/components/icons/gemini-logo";
import { WordmarkFooter } from "@/components/ui/wordmark-footer";
import { LandingReveal } from "@/components/LandingReveal";
import { BoardMock, CanvasMock, DocsMock } from "./_components/SurfaceVisuals";
import { SupportSection } from "./_components/SupportSection";
import { CAPABILITIES, LEAD_SURFACE, SECONDARY_SURFACES } from "./_data/landing";

const WRAP = "mx-auto w-full max-w-[1120px] px-6 md:px-10";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero — quiet topographic warmth, non-uniform compositor stagger, concentric app bezel */}
      <section className="topo-bg relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-28">
        <div className={`relative z-10 ${WRAP}`}>
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div
              style={{ animationDelay: "0ms" }}
              className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-[#15161a]/90 py-1.5 pr-3.5 pl-3 text-xs text-foreground/88 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <GeminiLogo size={15} label="Gemini" className="shrink-0" />
              <span className="font-mono text-[11px] tracking-tight text-foreground/85">
                Free to use · Live canvas &amp; spec sync
              </span>
            </div>

            <h1
              style={{ animationDelay: "45ms" }}
              className="hero-stagger mt-7 text-balance text-4xl leading-[1.03] font-semibold tracking-[-0.045em] text-foreground sm:text-6xl lg:text-[4.35rem]"
            >
              Draw the architecture.{" "}
              <span className="text-foreground/62">Keep the spec in sync.</span>
            </h1>

            <p
              style={{ animationDelay: "90ms" }}
              className="hero-stagger mt-5 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-[1.0625rem] sm:leading-7"
            >
              Describe what you are building once. Takumi maps the schema on an
              infinite canvas, writes the engineering spec beside it, and keeps
              both live for your team.
            </p>

            <div
              style={{ animationDelay: "140ms" }}
              className="hero-stagger mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
            >
              <Button asChild size="lg" className="h-11 gap-2 px-5 text-sm">
                <Link href="/sign-up">
                  Start a workspace
                  <ArrowRight className="size-4 transition-transform duration-160 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/button:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-11 px-5 text-sm">
                <Link href="#product">Explore surfaces</Link>
              </Button>
            </div>
          </div>

          {/* Concentric app bezel (outer 16px radius, 6px padding -> inner 10px radius) */}
          <div
            style={{ animationDelay: "195ms" }}
            className="hero-stagger mt-14 md:mt-16"
          >
            <div className="hero-scroll-tilt rounded-2xl border border-white/[0.09] bg-white/[0.02] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_32px_80px_-24px_rgba(0,0,0,0.85)]">
              <div className="overflow-hidden rounded-[10px] border border-white/[0.07] bg-[#131417]">
                <div className="flex h-10 items-center justify-between border-b border-white/[0.07] bg-[#17181c] px-4 text-xs">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src="/brand/mascot-dark.png"
                      alt=""
                      width={16}
                      height={16}
                      className="size-4 opacity-90"
                    />
                    <span className="font-mono text-xs text-foreground/90">
                      payment-service-v2
                    </span>
                  </div>

                  <div className="hidden items-center gap-0.5 rounded-md border border-white/[0.07] bg-black/30 p-0.5 font-mono text-[11px] sm:flex">
                    <span className="px-2 py-0.5 text-muted-foreground">Doc</span>
                    <span className="rounded-[4px] bg-white/[0.09] px-2 py-0.5 text-foreground">
                      Split
                    </span>
                    <span className="px-2 py-0.5 text-muted-foreground">Canvas</span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                    <span>Agent active</span>
                  </div>
                </div>

                <div className="aspect-video bg-card">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/videos/hero-poster.jpg"
                    aria-label="Takumi workspace walkthrough showing the agent drawing an architecture diagram alongside a live specification document"
                    className="size-full object-cover"
                  >
                    <source src="/videos/hero.webm" type="video/webm" />
                    <source src="/videos/hero.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet architectural spec strip */}
      <section className="border-y border-white/[0.07] bg-[#121316]">
        <dl
          className={`${WRAP} grid grid-cols-2 divide-white/[0.06] sm:grid-cols-4 sm:divide-x`}
        >
          {CAPABILITIES.map((item) => (
            <div
              key={item.label}
              className="py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0 lg:py-5"
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/80">
                {item.label}
              </dt>
              <dd className="mt-1 text-xs font-medium text-foreground/90 sm:text-sm">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Section 01 · Surfaces — calm 12-column bento */}
      <section id="product" className="scroll-mt-16 py-24 md:py-32">
        <div className={WRAP}>
          <LandingReveal className="max-w-xl">
            <SectionLabel>Surfaces</SectionLabel>
            <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-[2.35rem] md:leading-[1.12]">
              Three surfaces sharing one live state.
            </h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              The agent reads your canvas to write the spec, and reads your spec
              to update the diagram — while teammates edit beside you.
            </p>
          </LandingReveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            {/* Lead 12-column split card */}
            <LandingReveal className="lg:col-span-12">
              <article className="grid gap-8 rounded-2xl border border-white/[0.08] bg-[#141518] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-[border-color] duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-white/[0.14] sm:p-9 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                    {LEAD_SURFACE.eyebrow}
                  </span>
                  <h3 className="mt-2.5 text-balance text-2xl font-medium tracking-[-0.02em] text-foreground">
                    {LEAD_SURFACE.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-[15px]">
                    {LEAD_SURFACE.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5 text-sm leading-6 text-foreground/86">
                    {LEAD_SURFACE.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="mt-1 size-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-7">
                  <CanvasMock />
                </div>
              </article>
            </LandingReveal>

            {/* Bottom 6 + 6 equal-height cards */}
            <LandingReveal delay={0.04} className="flex lg:col-span-6">
              <article className="flex w-full flex-col justify-between gap-7 rounded-2xl border border-white/[0.08] bg-[#141518] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-[border-color] duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-white/[0.14] sm:p-8">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                    {SECONDARY_SURFACES[0].eyebrow}
                  </span>
                  <h3 className="mt-2 text-balance text-xl font-medium tracking-[-0.02em] text-foreground">
                    {SECONDARY_SURFACES[0].title}
                  </h3>
                  <p className="mt-2.5 max-w-[46ch] text-sm leading-6 text-muted-foreground">
                    {SECONDARY_SURFACES[0].description}
                  </p>
                </div>
                <DocsMock />
              </article>
            </LandingReveal>

            <LandingReveal delay={0.08} className="flex lg:col-span-6">
              <article className="flex w-full flex-col justify-between gap-7 rounded-2xl border border-white/[0.08] bg-[#141518] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-[border-color] duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-white/[0.14] sm:p-8">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                    {SECONDARY_SURFACES[1].eyebrow}
                  </span>
                  <h3 className="mt-2 text-balance text-xl font-medium tracking-[-0.02em] text-foreground">
                    {SECONDARY_SURFACES[1].title}
                  </h3>
                  <p className="mt-2.5 max-w-[46ch] text-sm leading-6 text-muted-foreground">
                    {SECONDARY_SURFACES[1].description}
                  </p>
                </div>
                <BoardMock />
              </article>
            </LandingReveal>
          </div>
        </div>
      </section>

      {/* Section 02 · Free & Voluntary Razorpay Coffee Support */}
      <section
        id="support"
        className="scroll-mt-16 border-t border-white/[0.07] bg-[#111215] py-24 md:py-32"
      >
        <div className={WRAP}>
          <LandingReveal className="mb-12 max-w-xl">
            <SectionLabel>Free &amp; Open</SectionLabel>
            <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-[2.35rem] md:leading-[1.12]">
              Free to use. Fuelled by coffee.
            </h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              Use the entire workspace with your team at zero cost. If Takumi
              helps you ship faster, you can optionally support its development.
            </p>
          </LandingReveal>

          <LandingReveal delay={0.05}>
            <SupportSection />
          </LandingReveal>
        </div>
      </section>

      {/* Closing CTA — quiet contour glow, zero noisy map coordinates */}
      <section className="topo-bg relative border-t border-white/[0.07] py-24 md:py-32">
        <LandingReveal
          className={`relative z-10 ${WRAP} flex flex-col items-center text-center`}
        >
          <Image
            src="/brand/mascot-dark.png"
            alt="Takumi mascot"
            width={36}
            height={36}
            className="opacity-88"
          />
          <h2 className="mt-5 max-w-lg text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
            Put your next diagram and spec in one workspace.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            Ready in seconds for solo builders and teams. No credit card or
            subscription setup.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="h-11 gap-2 px-5 text-sm">
              <Link href="/sign-up">
                Start a workspace
                <ArrowRight className="size-4 transition-transform duration-160 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/button:translate-x-0.5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 px-5 text-sm">
              <Link href="#support">Buy a coffee</Link>
            </Button>
          </div>
        </LandingReveal>
      </section>

      <WordmarkFooter
        name="takumi."
        legalName="Takumi"
        year={2026}
        status="Free & open · GPL-3.0"
        description="A collaborative workspace where your team and AI agent draw schemas and write specs together."
        columns={[
          {
            title: "Product",
            links: [
              { label: "Surfaces", href: "#product" },
              { label: "Buy a coffee", href: "#support" },
            ],
          },
          {
            title: "Workspace",
            links: [
              { label: "Sign in", href: "/sign-in" },
              { label: "Start a workspace", href: "/sign-up" },
              { label: "Dashboard", href: "/dashboard" },
            ],
          },
          {
            title: "Legal",
            links: [{ label: "Privacy Policy", href: "/privacy" }],
          },
        ]}
        className="border-t border-white/[0.07]"
      />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary/90">
      {children}
    </p>
  );
}
