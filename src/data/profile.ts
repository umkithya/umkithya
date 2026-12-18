import { asset } from "@/lib/base";

export const profile = {
  name: "Um Kithya",
  role: "Senior Web & Software Developer",
  tagline:
    "I build secure backend, web and mobile systems for insurance and finance — from business requirements to release and user support.",
  location: "Phnom Penh, Cambodia",
  email: "umkithya@gmail.com",
  photo: asset("/kithya.jpg"),
  socials: [
    { label: "GitHub", href: "https://github.com/umkithya" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/um-kithya/" },
    { label: "Telegram", href: "https://t.me/umkithya" },
  ],
  stats: [
    { value: "5+", label: "Years building software" },
    { value: "10+", label: "Systems in production" },
    { value: "3", label: "Layers: backend · web · mobile" },
  ],
  about:
    "Software developer with 5+ years building backend, web and mobile systems, now in the insurance and finance sector. At LY HOUR SBI I build, deploy and maintain the company's in-house systems — from business requirements to release and user support — with a focus on security and stability.",
  education: { degree: "B.Sc. Computer Science", school: "Royal University of Phnom Penh", period: "2018 — 2022" },
  languages: ["Khmer — Native", "English — Intermediate"],
};

export const skills = [
  { group: "Backend & Web", items: ["Java", "Spring Boot", "NestJS", "REST APIs", "TypeScript", "Next.js", "React"] },
  { group: "Databases", items: ["PostgreSQL", "Oracle", "MS SQL"] },
  { group: "Systems & DevOps", items: ["Docker", "Kubernetes", "Linux", "Windows Server"] },
  { group: "Mobile", items: ["Flutter", "Dart", "Swift", "SwiftUI", "Kotlin", "WebView JS bridge"] },
  { group: "Architecture", items: ["Clean Architecture", "MVVM", "SOLID", "DI"] },
  { group: "Security", items: ["AES encryption", "Token auth", "OWASP", "Data protection"] },
  { group: "Delivery", items: ["Requirements", "Workflow mapping", "UAT", "User guides", "Codemagic CI/CD"] },
  { group: "Tools", items: ["Git", "Crashlytics", "Postman", "Jira"] },
];

export const experience = [
  {
    role: "Senior Application and Development Officer",
    company: "LY HOUR SBI Insurance Plc.",
    logo: asset("/logos/lhsbi.png"),
    period: "Jan 2025 — Present",
    points: [
      "Maintain and troubleshoot in-house systems (customer app, CRM & staff app): fixes, production issues and reports; guide junior developers.",
      "Gather requirements and map workflows with business teams; write specs and user guides; run UAT, staff training and release rollout.",
      "Build backend services with Java Spring Boot; deploy with Docker and Kubernetes on Linux and Windows servers.",
      "Built secure communication (encryption, token auth, OWASP-aligned APIs); integrated third-party and enterprise middleware.",
    ],
  },
  {
    role: "Senior Officer, Mobile Developer",
    company: "Cambodian Standard Development & Supply",
    logo: asset("/logos/csds.png"),
    period: "Sep 2023 — Aug 2024",
    points: [
      "Led a team to design, build and release apps on schedule.",
      "Encrypted API requests and responses to protect data integrity and confidentiality.",
      "Added in-app log sharing and Crashlytics monitoring to speed up troubleshooting and raise stability.",
    ],
  },
  {
    role: "Full Stack Developer (Freelance)",
    company: "Microfinance Association of Cambodia",
    logo: asset("/logos/mac.png") as string | null,
    period: "Jul 2023 — Aug 2023",
    points: [
      "Built the Online Resource Center Hub, a financial documents web app, with Next.js, React and TypeScript.",
      "Worked with the client on requirements; delivered a responsive UI.",
    ],
  },
  {
    role: "iOS Developer",
    company: "Z1 Flexible Solution",
    logo: asset("/logos/z1.png"),
    period: "Jun 2021 — Sep 2023",
    points: [
      "Developed and maintained native iOS apps in Swift and SwiftUI; integrated and secured REST APIs; optimized performance.",
      "Built hybrid features with WebView and a JavaScript bridge; cached web content with resume and rollback on failed updates.",
    ],
  },
];

export const work: { name: string; logo: string; desc: string; links?: { label: string; href: string }[] }[] = [
  { name: "LHSBI Insurance App", logo: asset("/logos/lhsbi.png"), desc: "Customer app for policies, premium payments and service.",
    links: [
      { label: "App Store", href: "https://apps.apple.com/kh/app/ly-hour-sbi-insurance/id6759545874" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.lhsbi_digital.lhsbi_insurance_digital_app&hl=en" },
    ],
  },
  { name: "LHSBI CRM", logo: asset("/logos/lhsbi-crm.png"), desc: "Sales pipeline, leads, quotations and claims for the insurance sales team." },
  { name: "LHSBI Staff App", logo: asset("/logos/lhsbi-staff.png"), desc: "Internal app for staff workflows, approvals and day-to-day operations." },
  { name: "MFI Resource Center Hub", logo: asset("/logos/mac.png"), desc: "Financial documents web portal for Cambodian microfinance members.",
    links: [{ label: "Visit ORH", href: "https://orh.cma-academyforbfi.org/" }],
  },
  { name: "Z1 Super App", logo: asset("/logos/z1-app.png"), desc: "Multi-service iOS app integrating several services in one." },
  { name: "UT HR App", logo: asset("/logos/ut-hr.png"), desc: "HR system for attendance, leave and approvals." },
];
