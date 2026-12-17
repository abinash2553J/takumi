export const CAPABILITIES = [
  { label: "Canvas", value: "tldraw + custom ERD tables" },
  { label: "Documents", value: "BlockNote + live Yjs sync" },
  { label: "Agent", value: "Gemini 18-tool workspace loop" },
  { label: "Delivery", value: "Read-only links + vector PDF" },
] as const;

export const LEAD_SURFACE = {
  eyebrow: "Canvas & ERD",
  title: "Draws schemas and architecture node by node.",
  description:
    "The agent places editable tables, typed columns, and connectors directly onto an infinite canvas so you can drag or refine every detail in place.",
  points: [
    "Primary and foreign key columns linked with snapped arrows",
    "Targeted follow-up edits without regenerating the whole diagram",
    "Cloudflare Durable Object rooms sync every stroke in real time",
  ],
} as const;

export const SECONDARY_SURFACES = [
  {
    id: "docs",
    eyebrow: "Collaborative Specs",
    title: "Turns your diagram into a living engineering spec.",
    description:
      "Ask the agent to write up the canvas and it drafts structured headings, tables, and checklists straight into BlockNote beside your teammates' cursors.",
  },
  {
    id: "board",
    eyebrow: "Board & Export",
    title: "Tracks workspaces and ships crisp vector PDFs.",
    description:
      "Move active specs across your team board, publish view-only review links with zero sign-in friction, or export sharp document and canvas PDFs.",
  },
] as const;

export const FREE_FEATURES = [
  "Infinite tldraw canvas with typed ERD tables and connectors",
  "Collaborative BlockNote spec editor synced via Yjs",
  "Gemini workspace agent reading and editing both surfaces",
  "Team kanban board, view-only share links, and vector PDF export",
] as const;
