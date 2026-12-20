// Data for the interactive case study in the "Enterprise Banking & Financial System Architecture" post.
// Edit node descriptions, links and scenarios here; the components only render this data.

export type Tone = "ok" | "warn" | "error";

export type NodeId =
  | "mobile" | "web" | "atm" | "branch" | "partner"
  | "lb" | "gateway" | "auth"
  | "customer" | "account" | "payment" | "transaction" | "loan" | "notification" | "reporting" | "ocr" | "adapter"
  | "db" | "redis" | "kafka" | "core"
  | "k8s" | "cicd" | "iac" | "obs";

export type LayerId = "channels" | "edge" | "services" | "data" | "platform";

export type ArchNode = {
  id: NodeId;
  label: string;
  layer: LayerId;
  icon: string; // name looked up by TechIcon (falls back to first letter)
  tech: string[];
  role: string;
  solves?: string[]; // challenge titles from the post
};

export const layers: { id: LayerId; name: string }[] = [
  { id: "channels", name: "Channels" },
  { id: "edge", name: "Edge & security" },
  { id: "services", name: "Microservices · Spring Boot" },
  { id: "data", name: "Data, messaging & integration" },
  { id: "platform", name: "Platform & operations" },
];

const svc = ["Java 21", "Spring Boot"];

export const nodes: ArchNode[] = [
  // channels
  { id: "mobile", label: "Mobile Banking", layer: "channels", icon: "Flutter", tech: ["Flutter"],
    role: "Customer app for transfers, balances and loan requests. Talks only to the API gateway over TLS and holds short-lived tokens, never passwords." },
  { id: "web", label: "Internet Banking", layer: "channels", icon: "Next.js", tech: ["Next.js", "React"],
    role: "Browser channel for retail and corporate customers, with OIDC login and server-rendered pages for speed." },
  { id: "atm", label: "ATM", layer: "channels", icon: "ATM", tech: [],
    role: "Cash and balance channel. Reaches account services through the same gateway policies as digital channels." },
  { id: "branch", label: "Branch System", layer: "channels", icon: "Branch", tech: [],
    role: "Teller and back-office screens for branch staff, with role-based access and a full audit trail." },
  { id: "partner", label: "Partner API", layer: "channels", icon: "REST APIs", tech: ["REST APIs"],
    role: "Integrations for billers, insurers and wallets, exposed through scoped, rate-limited API clients." },

  // edge
  { id: "lb", label: "Load Balancer", layer: "edge", icon: "NGINX", tech: ["NGINX", "HAProxy"],
    role: "Terminates TLS and spreads traffic across gateway instances — the first step for scaling and availability.",
    solves: ["Scalability", "System Reliability"] },
  { id: "gateway", label: "API Gateway", layer: "edge", icon: "Spring Boot", tech: ["Spring Cloud Gateway"],
    role: "Single entry point. Validates tokens, applies rate limits, routes to the right service and adds a correlation ID for tracing.",
    solves: ["Security", "Scalability"] },
  { id: "auth", label: "Auth & Security", layer: "edge", icon: "Token auth", tech: ["Keycloak", "OAuth 2.0", "OIDC", "JWT"],
    role: "Central identity provider. Issues short-lived JWTs and manages roles, MFA and sessions, so services never handle credentials.",
    solves: ["Security"] },

  // services
  { id: "customer", label: "Customer", layer: "services", icon: "Spring Boot", tech: svc,
    role: "Customer profiles, KYC status and preferences." },
  { id: "account", label: "Account", layer: "services", icon: "Spring Boot", tech: svc,
    role: "Accounts and balances. Serves hot reads from Redis and goes through the core banking adapter for the system of record.",
    solves: ["Performance"] },
  { id: "payment", label: "Payment", layer: "services", icon: "Spring Boot", tech: svc,
    role: "Validates transfers, enforces limits and idempotency, and writes the payment and its outbox event in one database transaction.",
    solves: ["Financial Integrity"] },
  { id: "transaction", label: "Transaction", layer: "services", icon: "Spring Boot", tech: svc,
    role: "Transaction history and statements, built from payment events for fast queries." },
  { id: "loan", label: "Loan", layer: "services", icon: "Spring Boot", tech: svc,
    role: "Loan applications, repayment schedules and repayments." },
  { id: "notification", label: "Notification", layer: "services", icon: "Spring Boot", tech: svc,
    role: "Consumes events from Kafka and sends push, SMS and email confirmations." },
  { id: "reporting", label: "Reporting", layer: "services", icon: "Spring Boot", tech: svc,
    role: "Consumes events for reconciliation, regulatory and management reports.",
    solves: ["Financial Integrity"] },
  { id: "ocr", label: "OCR / Documents", layer: "services", icon: "FastAPI", tech: ["Python", "FastAPI", "PaddleOCR"],
    role: "Reads ID cards and documents for onboarding and claims — a Python service behind the same gateway." },
  { id: "adapter", label: "Core Banking Adapter", layer: "services", icon: "Spring Boot", tech: svc,
    role: "Isolates the legacy core: translates formats and protocols, and applies timeouts, retries and a circuit breaker.",
    solves: ["Legacy System Integration", "System Reliability"] },

  // data
  { id: "db", label: "Databases", layer: "data", icon: "PostgreSQL", tech: ["Oracle", "PostgreSQL", "MongoDB"],
    role: "Each service owns its data. Oracle and PostgreSQL hold financial records with ACID transactions; MongoDB stores documents.",
    solves: ["Financial Integrity", "Performance"] },
  { id: "redis", label: "Redis", layer: "data", icon: "Redis", tech: ["Redis"],
    role: "Distributed cache for hot reads, idempotency keys and gateway rate-limit counters.",
    solves: ["Performance", "Financial Integrity"] },
  { id: "kafka", label: "Kafka", layer: "data", icon: "Apache Kafka", tech: ["Apache Kafka"],
    role: "Event backbone. Payment events fan out to notification, reporting and audit without coupling services together.",
    solves: ["Scalability", "System Reliability"] },
  { id: "core", label: "Core Banking", layer: "data", icon: "Oracle", tech: [],
    role: "The existing system of record for ledgers and balances. Reached only through the adapter." },

  // platform
  { id: "k8s", label: "Kubernetes", layer: "platform", icon: "Kubernetes", tech: ["Docker", "Kubernetes", "K3s"],
    role: "Runs every service in containers with health checks, self-healing and horizontal autoscaling.",
    solves: ["Scalability", "System Reliability"] },
  { id: "cicd", label: "CI/CD & GitOps", layer: "platform", icon: "Codemagic CI/CD", tech: ["GitHub Actions", "Jenkins", "Argo CD", "Helm"],
    role: "Builds, tests and scans each service; Argo CD syncs Helm charts from Git, so deployments are repeatable and reversible." },
  { id: "iac", label: "Infrastructure as Code", layer: "platform", icon: "Terraform", tech: ["Terraform", "Ansible"],
    role: "Provisions machines and networks with Terraform and configures them with Ansible — the same steps for the lab and production." },
  { id: "obs", label: "Observability", layer: "platform", icon: "Grafana", tech: ["Prometheus", "Grafana", "ELK Stack", "OpenTelemetry", "Jaeger"],
    role: "Metrics, logs and traces in one place, so a failed transfer can be followed across every service.",
    solves: ["System Reliability"] },
];

// Who talks to whom (undirected, used to highlight neighbours).
export const links: [NodeId, NodeId][] = [
  ["mobile", "lb"], ["web", "lb"], ["atm", "lb"], ["branch", "lb"], ["partner", "lb"],
  ["lb", "gateway"], ["gateway", "auth"], ["gateway", "redis"],
  ["gateway", "customer"], ["gateway", "account"], ["gateway", "payment"], ["gateway", "transaction"], ["gateway", "loan"], ["gateway", "ocr"],
  ["payment", "account"], ["payment", "adapter"], ["account", "adapter"], ["loan", "adapter"], ["adapter", "core"],
  ["customer", "db"], ["account", "db"], ["payment", "db"], ["transaction", "db"], ["loan", "db"], ["ocr", "db"],
  ["account", "redis"], ["payment", "redis"],
  ["payment", "kafka"], ["kafka", "notification"], ["kafka", "reporting"], ["kafka", "transaction"],
  ["k8s", "cicd"], ["k8s", "iac"], ["k8s", "obs"], ["obs", "gateway"], ["obs", "payment"], ["obs", "adapter"],
];

export function neighbours(id: NodeId): NodeId[] {
  return links.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []));
}

export type Step = { text: string; nodes: Partial<Record<NodeId, Tone>> };
export type Scenario = { id: string; name: string; intro: string; outcome: string; outcomeTone: Tone; steps: Step[] };

export const scenarios: Scenario[] = [
  {
    id: "transfer",
    name: "Money transfer",
    intro: "The happy path: a customer sends money from the mobile app.",
    outcome: "Money moved exactly once, the customer was notified, and every hop was traced and audited.",
    outcomeTone: "ok",
    steps: [
      { text: "The customer submits a transfer request through the mobile application.", nodes: { mobile: "ok" } },
      { text: "The API gateway routes the authenticated request.", nodes: { lb: "ok", gateway: "ok", auth: "ok" } },
      { text: "The payment service validates permissions and transaction details.", nodes: { payment: "ok", redis: "ok" } },
      {
        text: "The appropriate financial system checks the available balance and processes the transfer.",
        nodes: { payment: "ok", account: "ok", adapter: "ok", core: "ok", db: "ok" },
      },
      { text: "A payment completion event is reliably published to Kafka.", nodes: { payment: "ok", db: "ok", kafka: "ok" } },
      { text: "Notification and reporting services consume the event.", nodes: { kafka: "ok", notification: "ok", reporting: "ok", transaction: "ok" } },
      { text: "Monitoring and audit systems record relevant operational information.", nodes: { obs: "ok" } },
    ],
  },
  {
    id: "duplicate",
    name: "Duplicate tap",
    intro: "On a weak connection the customer taps Send twice. Will they be charged twice?",
    outcome: "Charged once. The idempotency key turns the retry into a safe no-op.",
    outcomeTone: "ok",
    steps: [
      { text: "Two identical requests leave the app, both carrying the same Idempotency-Key.", nodes: { mobile: "warn" } },
      { text: "The gateway authenticates both requests and routes them to the payment service.", nodes: { lb: "ok", gateway: "ok", auth: "ok" } },
      { text: "The first request claims the idempotency key and is processed normally.", nodes: { payment: "ok", redis: "ok", db: "ok" } },
      { text: "The second request finds the key already used and gets the stored result back — no second debit.", nodes: { payment: "warn", redis: "ok", mobile: "ok" } },
      { text: "The duplicate is logged with its correlation ID for audit.", nodes: { obs: "ok" } },
    ],
  },
  {
    id: "outage",
    name: "Core banking outage",
    intro: "The legacy core stops responding in the middle of business hours.",
    outcome: "No partial transfers, no cascading failure, and recovery without a redeploy.",
    outcomeTone: "warn",
    steps: [
      { text: "A transfer request arrives and is authenticated as usual.", nodes: { mobile: "ok", lb: "ok", gateway: "ok", auth: "ok" } },
      { text: "The adapter calls core banking, which does not respond. Calls time out after a short limit instead of hanging.", nodes: { payment: "ok", adapter: "warn", core: "error" } },
      { text: "After repeated failures the circuit breaker opens: new calls fail fast, protecting threads and the rest of the system.", nodes: { adapter: "error", core: "error" } },
      { text: "The payment transaction rolls back — no money moves — and the app shows a clear “try again shortly” message.", nodes: { payment: "ok", db: "ok", mobile: "warn" } },
      { text: "Alerts fire in Grafana, and the trace in Jaeger points straight at the adapter.", nodes: { obs: "warn", adapter: "error" } },
      { text: "A half-open probe succeeds, the breaker closes and transfers resume automatically.", nodes: { adapter: "ok", core: "ok", payment: "ok" } },
    ],
  },
];

export const challengeAnchor = (title: string) => `challenge-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
