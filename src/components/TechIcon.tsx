import Image from "next/image";

// Icons by Icons8 (https://icons8.com). Free license requires the attribution link in the footer.
const color = (name: string) => `https://img.icons8.com/color/96/${name}.png`;
const white = (name: string) => `https://img.icons8.com/ios-filled/100/ffffff/${name}.png`;

const icons: Record<string, string> = {
  // platforms
  iOS: white("mac-os"),
  macOS: white("mac-os"),
  Android: color("android-os"),
  Web: color("web"),
  // languages & frameworks
  Flutter: color("flutter"),
  Dart: color("dart"),
  Swift: color("swift"),
  SwiftUI: color("swiftui"),
  UIKit: color("swift"),
  Kotlin: color("kotlin"),
  Java: color("java-coffee-cup-logo"),
  Python: color("python"),
  FastAPI: color("python"),
  PostgreSQL: color("postgreesql"),
  Firebase: color("firebase"),
  PDF: color("pdf"),
  "Android SDK": color("android-studio"),
  URLSession: color("networking-manager"),
  "WebView JS bridge": color("source-code"),
  // architecture & security
  MVVM: color("flow-chart"),
  "Clean Architecture": color("layers"),
  SOLID: color("module"),
  DI: color("syringe"),
  "AES encryption": color("data-encryption"),
  "Token auth": color("key-security"),
  "OWASP Mobile": color("security-checked"),
  // release & tools
  "App Store Connect": color("apple-app-store"),
  "Play Console": color("google-play"),
  "Codemagic CI/CD": color("cloud-sync"),
  Crashlytics: color("bug"),
  Xcode: color("xcode"),
  Git: color("git"),
  Jira: color("jira"),
  Postman: color("postman"),
  // backend, web & devops
  "Spring Boot": color("spring-logo"),
  NestJS: color("nestjs"),
  "REST APIs": color("api"),
  TypeScript: color("typescript"),
  "Next.js": color("nextjs"),
  React: color("react-native"),
  Oracle: color("oracle-logo"),
  "MS SQL": color("microsoft-sql-server"),
  Docker: color("docker"),
  Kubernetes: color("kubernetes"),
  Linux: color("linux"),
  "Windows Server": color("windows-10"),
  OWASP: color("security-checked"),
  "Data protection": color("safe"),
  Requirements: color("checklist"),
  "Workflow mapping": color("workflow"),
  UAT: color("test-passed"),
  "User guides": color("user-manual"),
  // architecture case study (Simple Icons, CC0: https://simpleicons.org)
  "Java 21": color("java-coffee-cup-logo"),
  "Spring Cloud Gateway": color("spring-logo"),
  NGINX: color("nginx"),
  HAProxy: color("load-balancer"),
  Keycloak: "https://cdn.simpleicons.org/keycloak/white",
  "OAuth 2.0": color("security-checked"),
  OIDC: color("id-verified"),
  JWT: color("key-security"),
  MongoDB: color("mongodb"),
  Redis: color("redis"),
  "Apache Kafka": "https://cdn.simpleicons.org/apachekafka/white",
  PaddleOCR: color("scanner"),
  K3s: color("kubernetes"),
  Terraform: color("terraform"),
  Ansible: color("ansible"),
  "GitHub Actions": "https://cdn.simpleicons.org/githubactions",
  Jenkins: color("jenkins"),
  "Argo CD": "https://cdn.simpleicons.org/argo",
  Helm: "https://cdn.simpleicons.org/helm/white",
  Prometheus: "https://cdn.simpleicons.org/prometheus",
  Grafana: color("grafana"),
  "ELK Stack": color("elasticsearch"),
  OpenTelemetry: "https://cdn.simpleicons.org/opentelemetry/f5a800",
  Jaeger: "https://cdn.simpleicons.org/jaeger",
  "Integration adapter": color("plugin"),
  "FastAPI OCR": color("scanner"),
  "Core banking": color("museum"),
  "External systems": color("api"),
  ATM: color("atm"),
  Branch: color("bank-building"),
  // marquee aliases
  CryptoKit: color("data-encryption"),
  Codemagic: color("cloud-sync"),
  "App Store": color("apple-app-store"),
  "Google Play": color("google-play"),
  "Visit ORH": color("web"),
};

export default function TechIcon({ name, size = 14 }: { name: string; size?: number }) {
  const src = icons[name];
  if (!src) {
    return (
      <span
        aria-hidden
        className="inline-flex shrink-0 items-center justify-center rounded bg-white/10 font-mono font-bold not-italic text-white/70"
        style={{ width: size, height: size, fontSize: Math.round(size * 0.6) }}
      >
        {name[0]}
      </span>
    );
  }
  return <Image src={src} alt="" width={size} height={size} unoptimized className="shrink-0 object-contain" />;
}

export function TechChip({ name, variant = "outline" }: { name: string; variant?: "outline" | "solid" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs ${
        variant === "outline" ? "border border-line text-mute" : "bg-white/5 text-white"
      }`}
    >
      <TechIcon name={name} />
      {name}
    </span>
  );
}
