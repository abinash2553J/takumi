type EntityField = {
  name: string;
  type: string;
  key?: "PK" | "FK";
};

export function CanvasMock() {
  return (
    <Frame>
      <div className="flex h-full flex-col">
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-white/8 px-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="truncate text-sm font-medium">Customer database</span>
            <span className="text-xs text-muted-foreground">Canvas</span>
          </div>
          <span className="text-xs text-muted-foreground">Saved</span>
        </div>
        <div
          className="relative flex-1 p-4"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgb(255 255 255 / 0.1) 1px, transparent 1px)",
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
              <marker id="surface-erd-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
                <path d="M0 0 L5 2.5 L0 5 Z" fill="var(--primary)" />
              </marker>
            </defs>
            <path
              d="M43 47 C48 47 52 55 57 55"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="0.7"
              markerEnd="url(#surface-erd-arrow)"
            />
          </svg>
          <div className="relative grid h-full grid-cols-[minmax(0,1fr)_24px_minmax(0,1fr)] items-center gap-1">
            <EntityTable
              name="users"
              fields={[
                { name: "id", type: "uuid", key: "PK" },
                { name: "email", type: "text" },
              ]}
            />
            <span aria-hidden="true" />
            <EntityTable
              name="projects"
              fields={[
                { name: "id", type: "uuid", key: "PK" },
                { name: "owner_id", type: "uuid", key: "FK" },
                { name: "name", type: "text" },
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
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-white/8 px-4">
          <span className="text-sm font-medium">Database schema</span>
          <span className="text-xs text-muted-foreground">Document</span>
        </div>
        <div className="flex-1 overflow-hidden px-5 py-4 sm:px-8">
          <p className="text-xs font-semibold tracking-wide text-foreground/90">Overview</p>
          <p className="mt-1 max-w-md text-xs leading-5 text-muted-foreground sm:text-sm">
            Each project belongs to one user.
          </p>
          <div className="mt-3 border-t border-white/8 pt-4">
            <p className="text-xs font-semibold tracking-wide text-foreground/90">Core fields</p>
            <div className="mt-2 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-primary">users</p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">id · uuid</p>
                <p className="text-xs leading-5 text-muted-foreground">email · text</p>
                <p className="hidden text-xs leading-5 text-muted-foreground lg:block">created_at · timestamptz</p>
              </div>
              <div>
                <p className="text-xs font-medium text-primary">projects</p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">id · uuid</p>
                <p className="text-xs leading-5 text-muted-foreground">owner_id · uuid</p>
                <p className="hidden text-xs leading-5 text-muted-foreground lg:block">created_at · timestamptz</p>
              </div>
            </div>
          </div>
          <div className="mt-4 hidden border-t border-white/8 pt-3 lg:block">
            <p className="text-xs font-semibold tracking-wide text-foreground/90">Ownership</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              projects.owner_id references users.id
            </p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function BoardMock() {
  const columns = [
    { title: "Planning", cards: ["Database plan", "Team access"] },
    { title: "In progress", cards: ["Project schema"] },
    { title: "In review", cards: ["ERD + spec"] },
    { title: "Done", cards: ["Onboarding flow"] },
  ];

  return (
    <Frame>
      <div className="flex h-full flex-col">
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-white/8 px-4">
          <span className="text-sm font-medium">Workspaces</span>
          <span className="rounded-md border border-white/10 px-2 py-1 text-[11px] text-muted-foreground">
            + New
          </span>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-2 p-3 lg:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title} className="min-w-0 rounded-md bg-white/[0.035] p-2">
              <div className="mb-2 flex items-center justify-between gap-1">
                <span className="truncate text-[11px] font-medium text-muted-foreground">
                  {column.title}
                </span>
                <span className="text-[10px] tabular-nums text-muted-foreground/70">
                  {column.cards.length}
                </span>
              </div>
              <div className="grid content-start gap-2">
                {column.cards.map((card, index) => (
                  <div
                    key={card}
                    className={`${index > 0 ? "hidden lg:block" : ""} min-h-11 rounded-md border border-white/[0.06] bg-card/90 p-1.5 text-[11px] leading-4 text-foreground/90 shadow-sm shadow-black/20`}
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
    <div className="min-w-0 overflow-hidden rounded-lg border border-white/10 bg-card/95 shadow-lg shadow-black/20">
      <div className="flex h-8 items-center border-b border-white/8 bg-primary/10 px-2.5">
        <span className="truncate text-xs font-semibold text-foreground">{name}</span>
      </div>
      {fields.map((field) => (
        <div
          key={field.name}
          className="flex h-7 items-center gap-1 border-b border-white/6 px-2 text-[10px] last:border-0"
        >
          {field.key ? (
            <span
              className={`w-5 shrink-0 rounded-sm text-center text-[10px] font-semibold ${
                field.key === "PK"
                  ? "bg-primary/15 text-primary"
                  : "bg-accent text-accent-foreground"
              }`}
            >
              {field.key}
            </span>
          ) : (
            <span className="w-5 shrink-0" />
          )}
          <span className="min-w-0 flex-1 truncate text-foreground/90">{field.name}</span>
          <span className="shrink-0 text-muted-foreground">{field.type}</span>
        </div>
      ))}
    </div>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="survey-frame">
      <div className="aspect-4/3 overflow-hidden rounded-2xl border border-white/10 bg-card/40 shadow-xl shadow-black/30">
        {children}
      </div>
    </div>
  );
}
