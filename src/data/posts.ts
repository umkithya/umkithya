// Blog posts. Add a new object to `posts` to publish an article.
// Each post body is a list of blocks, so no markdown library is needed.
// In "p", "list", "steps" and "challenge" text, wrap words in **double stars** for bold.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] } // numbered list
  | { type: "code"; lang: string; code: string }
  | { type: "quote"; text: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "challenge"; title: string; challenge: string; solution: string }
  | { type: "image"; src: string; alt: string; caption?: string } // src from /public, e.g. "/blog/diagram.png"
  | { type: "layers"; caption?: string; layers: { name: string; items: string[] }[] } // layered architecture diagram
  | { type: "meta"; items: { label: string; value: string }[] }
  | { type: "interactive"; id: "architecture-diagram" | "architecture-explorer" | "transfer-flow"; caption?: string }; // see components/case-study

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date, e.g. "2026-12-01"
  tags: string[];
  accent: string; // tailwind gradient classes, used when there is no cover image
  cover?: string; // cover image in /public, e.g. "/blog/my-cover.webp" (16:9 works best)
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "enterprise-banking-financial-system-architecture",
    title: "Enterprise Banking & Financial System Architecture",
    excerpt:
      "Designing secure, scalable, and resilient financial systems using modern software architecture and DevOps practices.",
    date: "2026-12-20",
    tags: ["System Design", "Software Architecture", "Fintech", "DevOps"],
    accent: "from-sky-400 via-blue-600 to-indigo-700",
    cover: "/blog/enterprise-banking-architecture.webp",
    body: [
      { type: "h2", text: "Project Overview" },
      {
        type: "p",
        text: "This architecture is a conceptual system design that explores how modern banking and insurance platforms can be built using Spring Boot, microservices, event-driven architecture, and container orchestration.",
      },
      {
        type: "p",
        text: "The objective is to demonstrate how different technologies work together to solve enterprise challenges, including security, performance, scalability, system integration, and operational reliability.",
      },

      { type: "h2", text: "Architecture Objectives" },
      {
        type: "list",
        items: [
          "Secure financial transactions and customer information.",
          "Support multiple digital banking channels.",
          "Enable independent service deployment and scaling.",
          "Improve application performance and availability.",
          "Integrate with core banking and external systems.",
          "Automate infrastructure and application deployment.",
          "Provide centralized monitoring and observability.",
        ],
      },

      { type: "h2", text: "System Architecture" },
      {
        type: "interactive",
        id: "architecture-diagram",
        caption: "Enterprise architecture: channels, edge and security, microservices, data, integration, platform and observability.",
      },
      {
        type: "p",
        text: "The architecture separates client applications, security, business services, data management, messaging, external integrations, and infrastructure into distinct layers.",
      },
      {
        type: "interactive",
        id: "architecture-explorer",
        caption: "Interactive: explore each component, what it does and which challenges it solves.",
      },

      { type: "h2", text: "Technology Stack" },
      {
        type: "table",
        head: ["Layer", "Technologies"],
        rows: [
          ["Frontend", "Next.js, React"],
          ["Mobile", "Flutter"],
          ["Load Balancer", "NGINX, HAProxy"],
          ["API Gateway", "Spring Cloud Gateway"],
          ["Authentication", "Keycloak, OAuth 2.0, JWT, OIDC"],
          ["Backend", "Java 21, Spring Boot"],
          ["Database", "Oracle, PostgreSQL, MongoDB"],
          ["Distributed Cache", "Redis"],
          ["Event Streaming", "Apache Kafka"],
          ["OCR", "Python, FastAPI, PaddleOCR"],
          ["Containerization", "Docker"],
          ["Orchestration", "Kubernetes, K3s"],
          ["Infrastructure", "Terraform, Ansible"],
          ["CI/CD", "GitHub Actions, Jenkins"],
          ["GitOps", "Argo CD, Helm"],
          ["Monitoring", "Prometheus, Grafana"],
          ["Logging", "ELK Stack"],
          ["Tracing", "OpenTelemetry, Jaeger"],
        ],
      },

      { type: "h2", text: "Technical Challenges & Solutions" },
      {
        type: "challenge",
        title: "Scalability",
        challenge: "Handling increasing numbers of concurrent users and financial transactions.",
        solution: "Use load balancing, independent microservices, and Kubernetes horizontal scaling.",
      },
      {
        type: "challenge",
        title: "Security",
        challenge: "Protecting sensitive financial information and preventing unauthorized access.",
        solution:
          "Implement centralized identity management, Spring Security, OAuth 2.0, role-based access control, TLS, rate limiting, and audit logging.",
      },
      {
        type: "challenge",
        title: "Performance",
        challenge: "Reducing API response times and database workload.",
        solution:
          "Apply Redis caching, database indexing, connection pooling, query optimization, and asynchronous processing.",
      },
      {
        type: "challenge",
        title: "Financial Integrity",
        challenge: "Preventing duplicate transactions and maintaining consistent financial records.",
        solution:
          "Implement database transactions, idempotency, transactional outbox patterns, reliable event processing, and reconciliation.",
      },
      {
        type: "challenge",
        title: "Legacy System Integration",
        challenge: "Connecting modern applications with existing core banking platforms.",
        solution: "Introduce a dedicated integration adapter using Spring Boot to isolate external system complexity.",
      },
      {
        type: "challenge",
        title: "System Reliability",
        challenge: "Maintaining service availability during application or infrastructure failures.",
        solution:
          "Use health checks, redundancy, automated recovery, circuit breakers, backup strategies, and disaster recovery planning.",
      },

      { type: "h2", text: "Example Business Flow: Money Transfer" },
      {
        type: "p",
        text: "Play the flow below to follow a transfer through the system, then switch scenarios to see how the design handles a **duplicate request** and a **core banking outage**.",
      },
      {
        type: "interactive",
        id: "transfer-flow",
        caption: "Interactive: step through the money transfer and two failure scenarios.",
      },

      { type: "h2", text: "Infrastructure & DevOps" },
      {
        type: "p",
        text: "The proposed infrastructure supports automated provisioning, configuration management, container deployment, and continuous delivery.",
      },
      {
        type: "p",
        text: "A local learning environment can be established using Ubuntu virtual machines on macOS, Terraform with a compatible provider, Ansible, and K3s.",
      },
      {
        type: "p",
        text: "This environment provides a practical foundation for testing distributed systems without requiring paid cloud infrastructure.",
      },

      { type: "h2", text: "Architectural Considerations" },
      { type: "p", text: "The design prioritizes:" },
      {
        type: "list",
        items: [
          "High availability",
          "Horizontal scalability",
          "Defense in depth",
          "Data consistency",
          "Fault tolerance",
          "Maintainability",
          "Observability",
          "Disaster recovery",
          "Regulatory considerations",
        ],
      },

      { type: "h2", text: "Future Enhancements" },
      {
        type: "list",
        items: [
          "Electronic KYC integration",
          "Intelligent document processing",
          "Real-time fraud detection",
          "Automated security testing",
          "Distributed load testing",
          "Service mesh integration",
          "Advanced disaster recovery",
        ],
      },

      { type: "h2", text: "Conclusion" },
      {
        type: "p",
        text: "This reference architecture demonstrates my approach to designing enterprise financial systems by combining software engineering, security, distributed systems, and DevOps principles.",
      },
      {
        type: "p",
        text: "The focus is not simply on adopting modern technologies, but on selecting appropriate solutions based on business requirements, operational complexity, security, and long-term maintainability.",
      },

      {
        type: "meta",
        items: [
          { label: "Author", value: "Um Kithya" },
          { label: "Category", value: "System Design · Software Architecture · Fintech · DevOps" },
          { label: "Project Type", value: "Conceptual Architecture & Technical Research" },
        ],
      },
    ],
  },
];

// Newest first.
export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function blockText(b: Block): string {
  switch (b.type) {
    case "list":
    case "steps":
      return b.items.join(" ");
    case "code":
      return b.code;
    case "table":
      return [...b.head, ...b.rows.flat()].join(" ");
    case "challenge":
      return `${b.title} ${b.challenge} ${b.solution}`;
    case "image":
      return b.caption ?? "";
    case "layers":
      return b.layers.flatMap((l) => [l.name, ...l.items]).join(" ");
    case "meta":
      return b.items.map((i) => `${i.label} ${i.value}`).join(" ");
    case "interactive":
      return b.caption ?? "";
    default:
      return b.text;
  }
}

export function readingTime(post: Post) {
  const words = post.body.map(blockText).join(" ").split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
