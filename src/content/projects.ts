export const projects = [
  {
    name: "Khazana",
    pitch: "Personal finance platform: an offline app plus a .NET microservices backend.",
    why: "Personal finance is my hobby, so I built the tool I wanted to trust.",
    points: [
      "10 .NET microservices behind a YARP gateway, each owning its PostgreSQL database",
      "Transactional outbox/inbox and sagas over RabbitMQ: no event lost or processed twice",
      "AES-256-GCM encryption on 5 platforms (49 ms unlock) and device-bound DPoP tokens",
      "1,633 automated tests in CI plus 320+ backend tests on Testcontainers",
    ],
    hood: [".NET 10", "YARP", "PostgreSQL", "RabbitMQ", "Outbox / inbox", "Sagas", "DPoP", "AES-256-GCM", "SQLite FTS5", "XIRR", "Flutter", "TypeScript"],
    links: [
      { label: "Try the demo", href: "https://khazana-app.netlify.app/demo/" },
      { label: "Code", href: "https://github.com/sandhoshsivanM/FinTech" },
    ],
    file: "khazana.app",
  },
  {
    name: "HireFlow Pro v2",
    pitch: "AI job application tracker on .NET 10 and React.",
    why: "",
    points: [
      "Clean-architecture API that queries 2 job APIs in parallel with 15 s timeouts",
      "4 AI features (resume match 0–100, tailoring, advice, chat) on Claude or Gemini, with a safe fallback",
      "Per-user monthly AI quotas across 3 plans, enforced with HTTP 429",
      "Deployed with Docker on Render with managed PostgreSQL",
    ],
    hood: [".NET 10", "ASP.NET Core", "EF Core", "PostgreSQL", "Claude + Gemini", "JWT", "Docker", "React 19"],
    links: [{ label: "Code", href: "https://github.com/sandhoshsivanM/hireflow-pro-v2" }],
    file: "hireflow.api",
  },
];
