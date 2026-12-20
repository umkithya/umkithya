// Enterprise architecture diagram for the banking case study.
// Pure SVG in a 1000 × 840 viewBox. Animated dashes on the connectors come
// from the `.flow` class in globals.css.
// Icons: Icons8 (https://icons8.com) and Simple Icons (https://simpleicons.org, CC0).

const i8 = (name: string) => `https://img.icons8.com/color/96/${name}.png`;
const si = (slug: string, color?: string) => `https://cdn.simpleicons.org/${slug}${color ? `/${color}` : ""}`;

const ic = {
  phone: i8("smartphone"),
  laptop: i8("laptop"),
  atm: i8("atm"),
  branch: i8("bank-building"),
  partner: i8("handshake"),
  nginx: i8("nginx"),
  spring: i8("spring-logo"),
  keycloak: si("keycloak", "white"),
  customer: i8("conference-call"),
  account: i8("wallet"),
  payment: i8("bank-card-back-side"),
  transaction: i8("exchange"),
  loan: i8("money-bag"),
  notification: i8("bell"),
  reporting: i8("combo-chart"),
  ocr: i8("scanner"),
  adapter: i8("plugin"),
  core: i8("museum"),
  oracle: i8("oracle-logo"), // wordmark: drawn wider, see WIDE
  postgres: i8("postgreesql"),
  mongo: i8("mongodb"),
  redis: i8("redis"),
  kafka: si("apachekafka", "white"),
  docker: i8("docker"),
  kubernetes: i8("kubernetes"),
  githubActions: si("githubactions"),
  jenkins: i8("jenkins"),
  argo: si("argo"),
  helm: si("helm", "white"),
  terraform: i8("terraform"),
  ansible: i8("ansible"),
  prometheus: si("prometheus"),
  grafana: i8("grafana"),
  elastic: i8("elasticsearch"),
  otel: si("opentelemetry", "f5a800"),
  jaeger: si("jaeger"),
};

type Variant = "default" | "accent" | "inner" | "external";

const boxClass: Record<Variant, string> = {
  default: "fill-panel stroke-white/15",
  accent: "fill-[#131b36] stroke-brand/70",
  inner: "fill-ink stroke-white/10",
  external: "fill-transparent stroke-white/35",
};

type BoxProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  icons?: string[];
  stack?: boolean; // icons on top, text centred below; otherwise icons on the left
  variant?: Variant;
};

const ICON = 24;
const GAP = 8;
// Wordmark logos that need a wider slot to stay readable (width in px).
const WIDE: Record<string, number> = { [ic.oracle]: 44 };
const slot = (src: string) => WIDE[src] ?? ICON;

function Box({ x, y, w, h, title, sub, icons = [], stack, variant = "default" }: BoxProps) {
  const cx = x + w / 2;
  const cy = y + h / 2;

  const frame = (
    <rect
      x={x} y={y} width={w} height={h} rx={10}
      className={boxClass[variant]}
      strokeWidth={variant === "accent" ? 1.5 : 1}
      strokeDasharray={variant === "external" ? "5 4" : undefined}
    />
  );

  if (stack) {
    const widths = icons.map(slot);
    const row = widths.reduce((a, b) => a + b, 0) + (icons.length - 1) * GAP;
    const lefts = widths.map((_, i) => cx - row / 2 + widths.slice(0, i).reduce((a, b) => a + b + GAP, 0));
    return (
      <g>
        {frame}
        {icons.map((src, i) => (
          <image key={src} href={src} x={lefts[i]} y={y + 12 - (widths[i] - ICON) / 2} width={widths[i]} height={widths[i]} />
        ))}
        <text x={cx} y={y + 54} textAnchor="middle" className="fill-white text-[13px] font-semibold">{title}</text>
        {sub && <text x={cx} y={y + 69} textAnchor="middle" className="fill-mute text-[10.5px]">{sub}</text>}
      </g>
    );
  }

  const tx = x + 14 + icons.length * (ICON + 4) + 4;
  return (
    <g>
      {frame}
      {icons.map((src, i) => (
        <image key={src} href={src} x={x + 14 + i * (ICON + 4)} y={cy - ICON / 2} width={ICON} height={ICON} />
      ))}
      <text x={tx} y={sub ? cy - 3 : cy + 4} className="fill-white text-[13px] font-semibold">{title}</text>
      {sub && <text x={tx} y={cy + 13} className="fill-mute text-[10.5px]">{sub}</text>}
    </g>
  );
}

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} className="fill-brand font-mono text-[10px] uppercase tracking-[0.18em]">
      {children}
    </text>
  );
}

// Connector. `both` puts an arrow head on each end; `telemetry` draws a faint static dotted line.
function Line({ d, both, telemetry }: { d: string; both?: boolean; telemetry?: boolean }) {
  if (telemetry) {
    return <path d={d} fill="none" className="stroke-emerald-300/40" strokeWidth={1} strokeDasharray="2 4" />;
  }
  return (
    <path
      d={d}
      fill="none"
      className="flow stroke-white/40"
      strokeWidth={1.25}
      markerEnd="url(#arch-arrow)"
      markerStart={both ? "url(#arch-arrow)" : undefined}
    />
  );
}

const channels = [
  { title: "Mobile Banking", sub: "Flutter", icon: ic.phone },
  { title: "Internet Banking", sub: "Next.js · React", icon: ic.laptop },
  { title: "ATM", sub: "Cash & balance", icon: ic.atm },
  { title: "Branch System", sub: "Teller · back office", icon: ic.branch },
  { title: "Partner API", sub: "Billers · insurers", icon: ic.partner },
];

const services = [
  { title: "Customer", sub: "Profiles · KYC", icon: ic.customer },
  { title: "Account", sub: "Balances", icon: ic.account },
  { title: "Payment", sub: "Transfers · limits", icon: ic.payment },
  { title: "Transaction", sub: "History · statements", icon: ic.transaction },
  { title: "Loan", sub: "Applications", icon: ic.loan },
  { title: "Notification", sub: "Push · SMS · email", icon: ic.notification },
  { title: "Reporting", sub: "Reconciliation", icon: ic.reporting },
  { title: "OCR / Documents", sub: "FastAPI · PaddleOCR", icon: ic.ocr },
];

const observability = [
  { name: "Prometheus", icon: ic.prometheus },
  { name: "Grafana", icon: ic.grafana },
  { name: "ELK Stack", icon: ic.elastic },
  { name: "OpenTelemetry", icon: ic.otel },
  { name: "Jaeger", icon: ic.jaeger },
];

export default function ArchitectureDiagram() {
  return (
    <div>
      <div className="overflow-x-auto rounded-2xl border border-line bg-panel/60 p-3 sm:p-5">
        <svg
          viewBox="0 0 1000 840"
          role="img"
          aria-labelledby="arch-title arch-desc"
          className="h-auto w-full min-w-[720px] font-sans"
        >
          <title id="arch-title">Enterprise banking system architecture</title>
          <desc id="arch-desc">
            Channels connect through a load balancer to the API gateway, which uses Keycloak for authentication and
            routes to Spring Boot microservices. Services use Oracle, PostgreSQL and MongoDB, Redis and Kafka, and reach
            core banking through an integration adapter. Everything runs on Kubernetes with CI/CD, infrastructure as code
            and centralized observability.
          </desc>

          <defs>
            <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" className="fill-white/60" />
            </marker>
          </defs>

          {/* ── Channels ── */}
          <Label x={20} y={28}>Channels</Label>
          {channels.map((c, i) => (
            <Box key={c.title} x={20 + i * 196} y={40} w={176} h={78} title={c.title} sub={c.sub} icons={[c.icon]} stack />
          ))}
          {channels.map((c, i) => (
            <path key={c.title} d={`M${108 + i * 196} 118 V136`} fill="none" className="stroke-white/40" strokeWidth={1.25} />
          ))}
          <path d="M108 136 H892" fill="none" className="stroke-white/40" strokeWidth={1.25} />
          <Line d="M500 136 V156" />

          {/* ── Edge & security ── */}
          <Label x={20} y={186}>Edge</Label>
          <Box x={380} y={156} w={240} h={52} title="Load Balancer" sub="NGINX · HAProxy · TLS" icons={[ic.nginx]} />
          <Line d="M500 208 V230" />
          <Box x={360} y={230} w={280} h={60} title="API Gateway" sub="Spring Cloud Gateway · rate limiting" icons={[ic.spring]} variant="accent" />
          <Box x={150} y={230} w={190} h={60} title="Auth & Security" sub="Keycloak · OAuth 2.0 · JWT" icons={[ic.keycloak]} />
          <Line d="M340 260 H360" both />
          <Line d="M500 290 V318" />

          {/* ── Microservices ── */}
          <rect x={150} y={318} width={610} height={218} rx={14} className="fill-brand/[0.06] stroke-brand/40" strokeWidth={1} />
          <image href={ic.spring} x={164} y={329} width={14} height={14} />
          <Label x={184} y={341}>Microservices · Spring Boot · Java 21</Label>
          {services.map((s, i) => (
            <Box
              key={s.title}
              x={165 + (i % 4) * 147.5}
              y={i < 4 ? 354 : 442}
              w={137.5}
              h={78}
              title={s.title}
              sub={s.sub}
              icons={[s.icon]}
              stack
              variant="inner"
            />
          ))}

          {/* ── Integration ── */}
          <Label x={790} y={344}>Integration</Label>
          <Box x={790} y={354} w={190} h={80} title="Core Banking Adapter" sub="Timeouts · circuit breaker" icons={[ic.adapter]} stack variant="accent" />
          <Line d="M760 394 H790" both />
          <Line d="M885 434 V462" both />
          <Box x={790} y={462} w={190} h={64} title="Core Banking" sub="Legacy · ledger · KYC" icons={[ic.core]} variant="external" />

          {/* ── Data & messaging ── */}
          <Label x={262} y={564}>Data & messaging</Label>
          <Line d="M245 536 V576" both />
          <Line d="M450 536 V576" both />
          <Line d="M660 536 V576" both />
          <Box x={150} y={576} w={190} h={82} title="Databases" sub="Oracle · PostgreSQL · MongoDB" icons={[ic.oracle, ic.postgres, ic.mongo]} stack />
          <Box x={360} y={576} w={180} h={82} title="Redis" sub="Cache · idempotency keys" icons={[ic.redis]} stack />
          <Box x={560} y={576} w={200} h={82} title="Apache Kafka" sub="Event streaming · outbox" icons={[ic.kafka]} stack />

          {/* ── Platform & DevOps ── */}
          <Label x={150} y={690}>Platform & DevOps</Label>
          <Box x={150} y={702} w={270} h={82} title="Container Platform" sub="Docker · Kubernetes · K3s" icons={[ic.docker, ic.kubernetes]} stack />
          <Box
            x={435} y={702} w={270} h={82}
            title="CI/CD & GitOps" sub="GitHub Actions · Jenkins · Argo CD · Helm"
            icons={[ic.githubActions, ic.jenkins, ic.argo, ic.helm]} stack
          />
          <Box x={720} y={702} w={260} h={82} title="Infrastructure as Code" sub="Terraform · Ansible" icons={[ic.terraform, ic.ansible]} stack />

          {/* ── Observability (side rail) ── */}
          <rect x={20} y={230} width={110} height={554} rx={14} className="fill-emerald-400/[0.04] stroke-emerald-300/30" strokeWidth={1} />
          <text x={75} y={254} textAnchor="middle" className="fill-emerald-300 font-mono text-[9.5px] uppercase tracking-[0.14em]">
            Observability
          </text>
          {observability.map((o, i) => (
            <g key={o.name}>
              <rect x={30} y={270 + i * 60} width={90} height={50} rx={8} className="fill-ink stroke-white/10" />
              <image href={o.icon} x={64} y={277 + i * 60} width={22} height={22} />
              <text x={75} y={312 + i * 60} textAnchor="middle" className="fill-white/85 text-[10.5px]">
                {o.name}
              </text>
            </g>
          ))}
          <text x={75} y={752} textAnchor="middle" className="fill-mute text-[10px]">metrics</text>
          <text x={75} y={766} textAnchor="middle" className="fill-mute text-[10px]">logs · traces</text>
          <Line d="M130 260 H150" telemetry />
          <Line d="M130 445 H150" telemetry />
          <Line d="M130 617 H150" telemetry />
          <Line d="M130 743 H150" telemetry />

          {/* ── Legend ── */}
          <g className="text-[10.5px]">
            <path d="M150 818 H182" className="flow stroke-white/40" strokeWidth={1.25} markerEnd="url(#arch-arrow)" />
            <text x={190} y={822} className="fill-mute">Request / data flow</text>
            <path d="M330 818 H362" className="stroke-emerald-300/50" strokeDasharray="2 4" />
            <text x={370} y={822} className="fill-mute">Telemetry</text>
            <rect x={450} y={810} width={26} height={16} rx={4} className="fill-transparent stroke-white/35" strokeDasharray="4 3" />
            <text x={484} y={822} className="fill-mute">External / legacy system</text>
            <rect x={640} y={810} width={26} height={16} rx={4} className="fill-[#131b36] stroke-brand/70" strokeWidth={1.5} />
            <text x={674} y={822} className="fill-mute">Key control point</text>
          </g>
        </svg>
      </div>
      <p className="mt-2 text-center text-xs text-mute sm:hidden">Swipe to see the full diagram →</p>
    </div>
  );
}
