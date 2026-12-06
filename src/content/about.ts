// The phrase in `mark` (About.tsx) must appear word for word in letter[1].
export const letter = [
  "I'm a Backend Developer (.NET) with 2.5+ years of experience building enterprise REST APIs in C#, ASP.NET Core, SQL Server, RabbitMQ, Redis and Azure.",
  "Since March 2024 I've built the backend of a 28-module ERP used by a 2,000+ employee client in Abu Dhabi: ~600 REST endpoints serving 500+ concurrent users.",
  "I do my best work where reliability matters: ledgers that must balance to the cent, slow queries that need fixing, and permissions that must never leak a row.",
];

export const letterMark = "28-module ERP";

export const stats = [
  { value: 2000, suffix: "+", prefix: "", label: "employees use it daily", hood: "Abu Dhabi client" },
  { value: 28, suffix: "", prefix: "", label: "modules, one codebase", hood: "HR, payroll, procurement, finance, facilities, safety" },
  { value: 600, suffix: "", prefix: "~", label: "REST endpoints", hood: "ASP.NET Core, EF Core, SQL Server" },
  { value: 500, suffix: "+", prefix: "", label: "concurrent users", hood: "Peak load in production" },
];

export const heart = [
  "Outside work I build in C# for fun. I shipped a 2D platformer in MonoGame with its own physics, controls and audio, and I'm now learning a 3D engine.",
  "I also study personal finance and investing. That interest led to Khazana, my encrypted, offline-first money app with a .NET microservices backend.",
];

export const hobbies = [
  { title: "Game development", line: "C# and MonoGame. One game shipped, with tests and CI on 3 platforms.", sticker: "/assets/game/gamepad.webp", tint: "var(--color-note-sky)" },
  { title: "Personal finance", line: "I study investing, and I built Khazana to track my own money.", sticker: "/assets/game/coin.webp", tint: "var(--color-note-mint)" },
];
