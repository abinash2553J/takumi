import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GeminiLogo } from "@/components/icons/gemini-logo";
import { MapAnnotations } from "./_components/MapAnnotations";
import { PricingPlans } from "@/components/PricingPlans";
import { WordmarkFooter } from "@/components/ui/wordmark-footer";
import { LandingReveal } from "@/components/LandingReveal";
import { AUDIENCES, STEPS, SURFACES } from "./_data/landing";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero over the topographic contours that define Takumi's visual identity. */}
      <section className="topo-bg relative flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden px-6 pt-10 pb-12 md:px-10 md:pt-12 md:pb-16">
        <MapAnnotations />
        <LandingReveal className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center py-10 text-center md:py-14">
          <div className="group inline-flex items-center gap-3 rounded-full bg-white/[0.08] py-1.5 pr-4 pl-3 ring-1 ring-white/15 backdrop-blur-md">
            <GeminiLogo size={20} label="Gemini" className="shrink-0 text-foreground/90" />
            <span className="text-xs font-medium text-foreground/90 sm:text-sm">
              One prompt. Canvas and docs in sync.
            </span>
          </div>

          <h1 className="mt-8 max-w-4xl text-5xl leading-[0.98] font-semibold tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            Draw the system.
            <span className="block text-primary">Write the plan.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Takumi turns a rough prompt into an editable canvas and a clear
            spec, then keeps both in sync as your team shapes the work.
          </p>

          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="gap-2 text-base">
              <Link href="/sign-up">
                Start with a prompt <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base">
              <Link href="#product">Explore the workspace</Link>
            </Button>
          </div>
        </LandingReveal>

        <div className="survey-frame scroll-tilt mx-auto w-full max-w-5xl">
          <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-card shadow-2xl shadow-black/40">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/videos/hero-poster.jpg"
              aria-label="Takumi walkthrough: the agent draws an architecture diagram and writes the spec"
              className="size-full object-cover"
            >
              <source src="/videos/hero.webm" type="video/webm" />
              <source src="/videos/hero.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* Social proof — short and factual since there's no real customer logos yet at early access */}
      <section className="border-t border-white/10 px-6 py-10 md:px-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm text-muted-foreground">
            Built for teams who sketch first and write specs second
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-muted-foreground/70">
            {AUDIENCES.map((audience) => (
              <span key={audience}>{audience}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Canvas + docs + team — the proof that this is a "workspace," not just a canvas app.
          The rows' copy lives in _data/landing.ts. */}
      <section
        id="product"
        className="border-t border-white/10 px-6 py-24 md:px-10"
      >
        <div className="mx-auto max-w-5xl">
          <LandingReveal className="max-w-xl">
            <SectionLabel>01 · Surfaces</SectionLabel>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              One agent, one workspace, your whole team
            </h2>
            <p className="mt-4 text-muted-foreground">
              Takumi isn&apos;t another AI diagram generator. The same agent
              reasons across your canvas and your docs, turning a rough sketch
              into a written spec without you copying anything by hand. And your
              team is right there with you.
            </p>
          </LandingReveal>

          <div className="mt-16 flex flex-col gap-20">
            {SURFACES.map(({ icon: Icon, visual: Visual, ...surface }, i) => (
              <LandingReveal key={surface.title} delay={i * 0.1}>
                <SurfaceRow
                  reverse={i % 2 === 1}
                  icon={<Icon className="size-5" />}
                  visual={<Visual />}
                  {...surface}
                />
              </LandingReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works — sets expectations for the shape-by-shape drawing before the CTA */}
      <section
        id="how-it-works"
        className="border-t border-white/10 px-6 py-24 md:px-10"
      >
        <div className="mx-auto max-w-5xl">
          <LandingReveal>
            <SectionLabel>02 · The route</SectionLabel>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Watch it think, not just the result
            </h2>
          </LandingReveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <LandingReveal key={step.title} delay={i * 0.1}>
                <Step
                  number={String(i + 1).padStart(2, "0")}
                  title={step.title}
                >
                  {step.body}
                </Step>
              </LandingReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing: the same plans, prices and checkout as the pricing page, straight from Clerk */}
      <section
        id="pricing"
        className="border-t border-white/10 px-6 py-24 md:px-10"
      >
        <LandingReveal className="mx-auto mb-12 max-w-5xl text-center">
          <SectionLabel>03 · Pricing</SectionLabel>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Start free, upgrade when it clicks
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
            Upgrade just yourself, or your whole team, billed per member.
          </p>
        </LandingReveal>
        <LandingReveal className="w-full">
          <PricingPlans />
        </LandingReveal>
      </section>

      {/* Closing CTA, back over the map so the page opens and closes on it */}
      <section className="topo-bg border-t border-white/10 px-6 py-28 md:px-10">
        <MapAnnotations />
        <LandingReveal className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <Image
            src="/brand/mascot-dark.png"
            alt=""
            width={40}
            height={40}
            className="opacity-80"
          />
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Give your workspace a collaborator
          </h2>
          <Button asChild size="lg" className="gap-2 text-base">
            <Link href="/sign-up">
              Get started free <ArrowRight className="size-4" />
            </Link>
          </Button>
        </LandingReveal>
      </section>
      <WordmarkFooter
        name="takumi."
        legalName="Takumi"
        year={2026}
        description="A shared workspace where your team and AI agent plan, draw, and write together."
        columns={[
          {
            title: "Explore",
            links: [
              { label: "Product", href: "#product" },
              { label: "How it works", href: "#how-it-works" },
              { label: "Pricing", href: "#pricing" },
            ],
          },
          {
            title: "Workspace",
            links: [
              { label: "Sign in", href: "/sign-in" },
              { label: "Get started", href: "/sign-up" },
              { label: "Dashboard", href: "/dashboard" },
            ],
          },
        ]}
        className="border-t border-white/10"
      />
    </div>
  );
}

function SurfaceRow({
  icon,
  title,
  description,
  bullets,
  reverse,
  visual,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  bullets: string[];
  reverse?: boolean;
  visual: React.ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-10 md:flex-row md:items-center ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className="flex-1">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
          {icon}
        </div>
        <h3 className="mt-4 text-xl font-medium">{title}</h3>
        <p className="mt-2 text-muted-foreground">{description}</p>
        <ul className="mt-5 space-y-2.5">
          {bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 text-sm text-muted-foreground"
            >
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
      {/* Static mock UI for each surface */}
      <div className="flex-1">{visual}</div>
    </div>
  );
}

// Map-legend style eyebrow above a heading, matching the corner annotations.
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary/80">
      <span className="size-1.5 rotate-45 border border-primary/70" />
      {children}
    </p>
  );
}

function Step({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      {/* Waypoint on a dashed trail, so the steps read as one route */}
      <div className="flex items-center gap-3">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-primary/60 font-mono text-[10px] text-primary">
          {number}
        </span>
        <span className="h-px flex-1 border-t border-dashed border-white/15" />
      </div>
      <h3 className="mt-4 font-medium">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}
