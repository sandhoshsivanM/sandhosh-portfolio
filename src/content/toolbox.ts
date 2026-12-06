// Groups follow the resume's skill lines, so the site and the PDF say the same thing.
export const toolbox = [
  { title: "Backend", tools: ["C#", ".NET 9/10", "ASP.NET Core Web API", "EF Core", "LINQ", "Dapper", "SignalR"], stickers: ["csharp", "dotnet"] },
  { title: "Data & messaging", tools: ["SQL Server", "T-SQL", "PostgreSQL", "Redis", "RabbitMQ"], stickers: ["sql", "redis", "rabbitmq"] },
  { title: "Cloud & DevOps", tools: ["Azure", "Docker", "CI/CD", "JWT", "xUnit", "OpenTelemetry"], stickers: ["azure", "docker"] },
  { title: "Game development", tools: ["MonoGame", "C#", "next: a 3D engine"], stickers: [] as string[], game: true },
];

// Client-side work is integration only, so it sits last and small.
export const integration = { title: "Front-end integration", tools: ["TypeScript", "React", "Angular"], stickers: ["typescript", "react"] };

export const aiTools = [
  { name: "Claude", src: "/assets/icons/ai-claude.webp" },
  { name: "Cursor", src: "/assets/icons/ai-cursor.webp" },
  { name: "Copilot", src: "/assets/icons/ai-copilot.webp" },
];
