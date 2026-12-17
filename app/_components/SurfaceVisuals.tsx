type EntityField = {
  name: string;
  type: string;
  key?: "PK" | "FK";
};

export function CanvasMock() {
  return (
    <Frame>
      <div className="flex h-full flex-col">
        <div className="flex h-10 shrink-0 items-center justify-between border-b border-white/[0.07] bg-white/[0.015] px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="truncate font-mono text-xs font-medium text-foreground/90">
              billing-schema.canvas
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary/90" aria-hidden="true" />
            Live
          </span>
        </div>

        <div
          className="relative flex-1 p-4 sm:p-5"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgb(255 255 255 / 0.08) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <marker
                id="surface-erd-arrow"
                markerWidth="5"
                markerHeight="5"
                refX="4"
                refY="2.5"
                orient="auto"
              >
                <path d="M0 0 L5 2.5 L0 5 Z" fill="var(--primary)" />
              </marker>
            </defs>
            <path
              d="M44 46 C49 46 51 55 56 55"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="0.65"
              markerEnd="url(#surface-erd-arrow)"
            />
          </svg>

          <div className="relative grid h-full grid-cols-[minmax(0,1fr)_24px_minmax(0,1fr)] items-center gap-1">
            <EntityTable
              name="users"
              fields={[
                { name: "id", type: "uuid", key: "PK" },
                { name: "email", type: "text" },
                { name: "role", type: "enum" },
              ]}
            />
            <span aria-hidden="true" />
            <EntityTable
              name="workspaces"
              fields={[
                { name: "id", type: "uuid", key: "PK" },
                { name: "owner_id", type: "uuid", key: "FK" },
                { name: "status", type: "text" },
              ]}
            />
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function DocsMock() {
  return (
    <Frame>
      <div className="flex h-full flex-col">
        <div className="flex h-10 shrink-0 items-center justify-between border-b border-white/[0.07] bg-white/[0.015] px-4">
          <span className="font-mono text-xs font-medium text-foreground/90">
            architecture-spec.md
          </span>
          <span className="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
            2 editing
          </span>
        </div>

        <div className="flex-1 overflow-hidden px-5 py-4 sm:px-6">
          <p className="text-xs font-semibold tracking-tight text-foreground">
            1. Ownership &amp; Tenancy
          </p>
          <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
            Every workspace maps to a single owner while syncing Yjs blocks across active members.
          </p>

          <div className="mt-3.5 border-t border-white/[0.07] pt-3.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground/80">
              Synced entities
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <p className="font-mono text-[11px] font-medium text-primary">users</p>
                <p className="mt-1 font-mono text-[10px] leading-4 text-muted-foreground">
                  id · uuid (PK)
                </p>
                <p className="font-mono text-[10px] leading-4 text-muted-foreground">
                  email · text
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <p className="font-mono text-[11px] font-medium text-primary">workspaces</p>
                <p className="mt-1 font-mono text-[10px] leading-4 text-muted-foreground">
                  id · uuid (PK)
                </p>
                <p className="font-mono text-[10px] leading-4 text-muted-foreground">
                  owner_id → users.id
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function BoardMock() {
  const columns = [
    { title: "Planning", cards: ["Auth & tenancy", "Rate limits"] },
    { title: "In progress", cards: ["Billing ERD"] },
    { title: "In review", cards: ["Payment spec v2"] },
    { title: "Shipped", cards: ["Onboarding"] },
  ];

  return (
    <Frame>
      <div className="flex h-full flex-col">
        <div className="flex h-10 shrink-0 items-center justify-between border-b border-white/[0.07] bg-white/[0.015] px-4">
          <span className="font-mono text-xs font-medium text-foreground/90">Team board</span>
          <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            Share · PDF
          </span>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-2 p-3 lg:grid-cols-4">
          {columns.map((column) => (
            <div
              key={column.title}
              className="min-w-0 rounded-lg border border-white/[0.05] bg-white/[0.02] p-2"
            >
              <div className="mb-2 flex items-center justify-between gap-1">
                <span className="truncate text-[11px] font-medium text-muted-foreground">
                  {column.title}
                </span>
                <span className="font-mono text-[10px] tabular-nums text-muted-foreground/65">
                  {column.cards.length}
                </span>
              </div>
              <div className="grid content-start gap-1.5">
                {column.cards.map((card, index) => (
                  <div
                    key={card}
                    className={`${
                      index > 0 ? "hidden lg:block" : ""
                    } rounded-md border border-white/[0.07] bg-[#16171b] px-2 py-2 text-[11px] leading-4 text-foreground/90 shadow-xs`}
                  >
                    {card}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function EntityTable({ name, fields }: { name: string; fields: EntityField[] }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-white/[0.09] bg-[#16171b] shadow-lg shadow-black/30">
      <div className="flex h-7 items-center border-b border-white/[0.07] bg-white/[0.03] px-2.5">
        <span className="truncate font-mono text-[11px] font-medium text-foreground">{name}</span>
      </div>
      {fields.map((field) => (
        <div
          key={field.name}
          className="flex h-6.5 items-center gap-1.5 border-b border-white/[0.05] px-2 font-mono text-[10px] last:border-0"
        >
          {field.key ? (
            <span
              className={`w-5 shrink-0 rounded-xs py-px text-center text-[9px] font-semibold ${
                field.key === "PK"
                  ? "bg-primary/15 text-primary"
                  : "bg-white/[0.07] text-foreground/80"
              }`}
            >
              {field.key}
            </span>
          ) : (
            <span className="w-5 shrink-0" />
          )}
          <span className="min-w-0 flex-1 truncate text-foreground/90">{field.name}</span>
          <span className="shrink-0 text-muted-foreground/80">{field.type}</span>
        </div>
      ))}
    </div>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="aspect-4/3 overflow-hidden rounded-xl border border-white/[0.08] bg-[#101114] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_16px_36px_-18px_rgba(0,0,0,0.65)]">
      {children}
    </div>
  );
}
