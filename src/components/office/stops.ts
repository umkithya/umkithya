const POST = "/blog/enterprise-banking-financial-system-architecture/";

export type Point = [number, number];

type Stop = {
  task: string;
  seat: Point;
  aisle: number;
  facing: 1 | -1;
  time: string;
  room: string;
  // Pixel coordinates in the original 1536 × 1024 illustration.
  x: number;
  y: number;
  title: string;
  body: string;
  tech: string[];
  link: { label: string; href: string };
};

export const stops: Stop[] = [
  {
    task: "coffee", seat: [144, 512], aisle: 0, facing: 1,
    time: "07:30",
    room: "Coffee bar",
    x: 180, y: 326,
    title: "Coffee, then commits",
    body: "I check overnight alerts over my first coffee. If a customer hit a crash, I want to know before standup.",
    tech: ["Crashlytics", "Git"],
    link: { label: "About me", href: "/#about" },
  },
  {
    task: "meeting", seat: [373, 376], aisle: 1, facing: 1,
    time: "09:00",
    room: "Meeting room",
    x: 454, y: 267,
    title: "Map the workflow",
    body: "I walk through each step with the business team, then turn our whiteboard sketches into specs and user guides.",
    tech: ["Workflow mapping", "Jira"],
    link: { label: "See experience", href: "/#work" },
  },
  {
    task: "desk", seat: [817, 640], aisle: 5, facing: -1,
    time: "10:00",
    room: "My desk",
    x: 731, y: 394,
    title: "Time to write code",
    body: "At LY HOUR SBI, I work across the stack, from Spring Boot services to the CRM and mobile apps for staff and customers.",
    tech: ["Java", "Next.js", "Flutter", "Swift"],
    link: { label: "Selected work", href: "/#work" },
  },
  {
    task: "security", seat: [346, 634], aisle: 3, facing: -1,
    time: "12:00",
    room: "Security desk",
    x: 275, y: 452,
    title: "Protect customer data",
    body: "I check how our financial APIs authenticate each request and how we encrypt data going to and from the app.",
    tech: ["AES encryption", "Token auth", "OWASP"],
    link: { label: "Explore the architecture", href: POST },
  },
  {
    task: "lounge", seat: [518, 801], aisle: 4, facing: 1,
    time: "13:30",
    room: "Lounge",
    x: 625, y: 674,
    title: "Review code together",
    body: "I sit down with junior developers to work through a fix and talk about what would make the next change easier.",
    tech: ["MVVM", "SOLID", "Git"],
    link: { label: "See experience", href: "/#work" },
  },
  {
    task: "lab", seat: [1033, 744], aisle: 6, facing: -1,
    time: "14:30",
    room: "Testing lab",
    x: 920, y: 667,
    title: "Test with real users",
    body: "I watch staff try the new build on their devices. The spots where they pause tell me what needs another pass.",
    tech: ["UAT", "Postman", "User guides"],
    link: { label: "See experience", href: "/#work" },
  },
  {
    task: "server", seat: [931, 388], aisle: 8, facing: 1,
    time: "16:00",
    room: "Server room",
    x: 1080, y: 183,
    title: "Deploy the services",
    body: "I package services with Docker and deploy them on Kubernetes. Mobile builds go through Codemagic.",
    tech: ["Docker", "Kubernetes", "Linux"],
    link: { label: "Explore the architecture", href: POST },
  },
  {
    task: "support", seat: [1213, 636], aisle: 7, facing: 1,
    time: "17:00",
    room: "Support desk",
    x: 1298, y: 441,
    title: "Track down a crash",
    body: "I match crash reports with logs shared from the app, reproduce the issue, ship a fix and write up what happened.",
    tech: ["Crashlytics", "Git"],
    link: { label: "See experience", href: "/#work" },
  },
  {
    task: "release", seat: [1034, 459], aisle: 8, facing: 1,
    time: "19:00",
    room: "Release desk",
    x: 1100, y: 355,
    title: "Publish the apps",
    body: "I manage releases on the App Store and Google Play. I also publish my own apps and tools under the Rohas name.",
    tech: ["App Store Connect", "Play Console"],
    link: { label: "Browse products", href: "/#products" },
  },
  {
    task: "library", seat: [1393, 478], aisle: 10, facing: -1,
    time: "21:00",
    room: "Library",
    x: 1340, y: 304,
    title: "Read, then write",
    body: "I wind down with some reading on software architecture and turn lessons from my latest build into notes for the blog.",
    tech: ["Architecture", "Writing"],
    link: { label: "Read the blog", href: "/blog/" },
  },
];
