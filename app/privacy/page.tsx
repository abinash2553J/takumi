import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Takumi",
  description: "How Takumi collects, uses, and protects your data.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16 text-sm leading-7 text-muted-foreground">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-muted-foreground/80">Last updated: December 14, 2026</p>

      <section className="mt-8 space-y-3">
        <h2 className="text-base font-medium text-foreground">1. Information We Collect</h2>
        <p>
          When you sign in to Takumi (including via Google OAuth through Clerk), we receive your
          name, email address, and profile image to create and identify your account and
          organization memberships. We also store the workspaces, documents, canvases, and AI
          agent usage records you create in the app.
        </p>
      </section>

      <section className="mt-6 space-y-3">
        <h2 className="text-base font-medium text-foreground">2. How We Use Information</h2>
        <p>
          Your information is used strictly to provide and secure Takumi: authenticating your
          session, syncing collaborative documents and canvases with authorized workspace members,
          and running AI agent requests you submit.
        </p>
      </section>

      <section className="mt-6 space-y-3">
        <h2 className="text-base font-medium text-foreground">3. Third-Party Services</h2>
        <p>
          Takumi relies on infrastructure providers to operate the service, including Clerk
          (authentication), PostgreSQL hosting (data storage), Supabase Realtime and Cloudflare
          Workers (real-time collaboration), Vercel (hosting), and Google Gemini (AI agent
          responses when you prompt the agent). We do not sell your personal data.
        </p>
      </section>

      <section className="mt-6 space-y-3">
        <h2 className="text-base font-medium text-foreground">4. Data Retention &amp; Deletion</h2>
        <p>
          We retain your account and workspace data for as long as your account is active. You can
          delete workspaces directly in the app, or request full account data deletion by
          contacting the workspace administrator.
        </p>
      </section>
    </main>
  );
}

