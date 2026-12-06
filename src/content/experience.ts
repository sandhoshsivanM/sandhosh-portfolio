// Mirrors the Experience section of the resume. **text** renders bold (the metrics).
export const experience = [
  {
    company: "Technoduces Info Solutions Pvt Ltd",
    role: "Backend Developer (.NET)",
    when: "Mar 2024 – Present",
    where: "Coimbatore, Tamil Nadu",
    scope: "Backend of a 28-module ERP (HR, procurement, finance, facilities, safety) for a 2,000+ employee client in Abu Dhabi.",
    points: [
      "Architected and built the backend: **~600 REST endpoints** on .NET 9 and ASP.NET Core, serving **500+ concurrent users**.",
      "Prevented duplicate transaction postings with an idempotent accounting ledger (**16 transaction types**) and RabbitMQ-based retries; duplicates fell to **zero** and the ledger passed internal audit.",
      "Restored production stability after an unindexed **104 GB** log table spiked CPU: composite indexes and two-level caching (FusionCache + Redis) cut slow queries below **100 ms** and P95 latency by **~30%**.",
      "Saved the client **20 hours a month** of manual data entry by reading **9 document types** with Azure Document Intelligence OCR and turning them into structured records.",
    ],
    tags: [".NET 9", "ASP.NET Core", "C#", "EF Core", "SQL Server", "RabbitMQ", "Redis", "Azure"],
  },
];
