import { useReducedMotion } from 'framer-motion';

// Hero moment: the legal case management platform at Outamation.
// A case travels form → API → workflow engine → work queue → SQL Server,
// slipping under each node it passes through as if being processed.
// The dashed path is workflow version propagation out to every tenant.
// Everything shown is from the resume; nothing from other roles.

const NODES = [
  { id: 'ui',     x: 20,  y: 20,  w: 200, title: 'Angular',          sub: 'dynamic form engine' },
  { id: 'api',    x: 340, y: 20,  w: 200, title: '.NET Core API',    sub: 'REST · tenant resolution' },
  { id: 'wf',     x: 150, y: 150, w: 260, title: 'Workflow engine',  sub: 'activities · versioned', hub: true },
  { id: 'queue',  x: 20,  y: 290, w: 200, title: 'Work queue',       sub: 'rule-based assignment' },
  { id: 'tenant', x: 340, y: 290, w: 200, title: 'Tenant workflows', sub: 'updates propagated' },
  { id: 'db',     x: 180, y: 392, w: 200, title: 'SQL Server',       sub: '20+ isolated tenants' },
];

const CASE_PATH = 'M220,52 H440 V117 H330 V182 H230 V252 H120 V424 H300';
const PROPAGATION_PATH = 'M330,182 V252 H440 V424 H300';

const FLOW = [
  { title: 'Angular', sub: 'dynamic form engine' },
  { title: '.NET Core API', sub: 'REST · tenant resolution' },
  { title: 'Workflow engine', sub: 'activities · versioned', hub: true },
  { title: 'Work queue', sub: 'rule-based assignment' },
  { title: 'SQL Server', sub: '20+ isolated tenants' },
];

const SystemDiagram = () => {
  const reduce = useReducedMotion();

  return (
    <figure className="panel m-0 overflow-hidden">
      <div className="flex h-12 items-center justify-between border-b border-hairline px-5">
        <span className="text-sm font-medium text-ink">Legal case management</span>
        <span className="font-mono text-xs text-muted">Outamation · 2026</span>
      </div>

      {/* Desktop and tablet: drawn diagram */}
      <div
        className="hidden px-5 py-6 sm:block"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--hairline) 1px, transparent 1.2px)',
          backgroundSize: '20px 20px',
        }}
      >
        <svg viewBox="0 0 560 470" className="block h-auto w-full" role="img"
          aria-label="A case submitted through the Angular dynamic form engine goes to the .NET Core API, then the workflow engine, which assigns it through a rule-based work queue and stores it in SQL Server across 20+ isolated tenants. Workflow version updates propagate to every tenant.">
          <path d={PROPAGATION_PATH} fill="none" className="stroke-muted" strokeOpacity="0.55" strokeWidth="1.25" strokeDasharray="3 5" />
          <path d={CASE_PATH} fill="none" className="stroke-accent" strokeOpacity="0.7" strokeWidth="1.5" strokeLinejoin="round" />

          <g>
            <circle r="9" className="fill-accent" fillOpacity="0.18" />
            <circle r="4" className="fill-accent" />
            {reduce ? (
              <animateMotion dur="0.01s" fill="freeze" path={CASE_PATH} keyPoints="0.12;0.12" keyTimes="0;1" calcMode="linear" />
            ) : (
              <animateMotion dur="6s" repeatCount="indefinite" path={CASE_PATH}
                keyPoints="0;1;1" keyTimes="0;0.8;1" calcMode="linear" />
            )}
          </g>

          {NODES.map((n) => (
            <g key={n.id}>
              <rect x={n.x} y={n.y} width={n.w} height="64" rx="12"
                className={n.hub ? 'fill-surface stroke-accent' : 'fill-surface stroke-hairline'}
                strokeOpacity={n.hub ? 0.6 : 1} strokeWidth="1" />
              {n.hub && <rect x={n.x} y={n.y} width={n.w} height="64" rx="12" className="fill-accent" fillOpacity="0.08" />}
              <text x={n.x + 16} y={n.y + 28} className="fill-ink font-sans" fontSize="14" fontWeight="500">{n.title}</text>
              <text x={n.x + 16} y={n.y + 47} className={n.hub ? 'fill-accent font-mono' : 'fill-muted font-mono'} fontSize="11.5">{n.sub}</text>
            </g>
          ))}
        </svg>

        <div className="mt-4 flex items-center gap-6 font-mono text-xs text-muted">
          <span className="flex items-center gap-2">
            <span className="block h-px w-6 bg-accent" />
            Case path
          </span>
          <span className="flex items-center gap-2">
            <span className="block w-6 border-t border-dashed border-muted" />
            Version propagation, 40% less manual effort
          </span>
        </div>
      </div>

      {/* Phone: the case path as a vertical flow */}
      <ol className="relative flex flex-col gap-3 px-5 py-5 sm:hidden">
        <span aria-hidden className="absolute bottom-10 left-[36px] top-10 w-px bg-accent opacity-60" />
        {FLOW.map((n) => (
          <li
            key={n.title}
            className="relative flex items-center gap-3 rounded-xl border p-3"
            style={
              n.hub
                ? { borderColor: 'color-mix(in srgb, var(--accent) 55%, transparent)', background: 'color-mix(in srgb, var(--accent) 10%, var(--surface))' }
                : { borderColor: 'var(--hairline)', background: 'var(--surface)' }
            }
          >
            <span className={`h-2 w-2 shrink-0 rounded-full ${n.hub ? 'bg-accent' : 'bg-muted'}`} />
            <span className="min-w-0">
              <span className="block text-sm font-medium text-ink">{n.title}</span>
              <span className={`block font-mono text-xs ${n.hub ? 'text-accent' : 'text-muted'}`}>{n.sub}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
};

export default SystemDiagram;
