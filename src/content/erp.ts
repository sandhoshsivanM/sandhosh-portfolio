export type ErpScreen = "calendar" | "flow" | "ledger" | "workorder" | "checklist" | "ocr";

export const erpModules: { title: string; line: string; hood: string; screen: ErpScreen; note?: string }[] = [
  { title: "HR & payroll", line: "Attendance, leave and salary runs for 2,000+ employees, calculated automatically.", hood: "Scheduled jobs, payroll rules, role-based access", screen: "calendar" },
  { title: "Procurement", line: "Purchasing from request to paid invoice, with budget checks at every step.", hood: "RFQ → PO → GRN → invoice workflow", screen: "flow" },
  { title: "Finance & ledger", line: "Every transaction posts to a double-entry ledger, once and exactly once.", hood: "Double-entry GL, 16 idempotent posting handlers", screen: "ledger", note: "Finance is also my hobby" },
  { title: "Facilities", line: "Assets, planned maintenance and work orders, so repairs happen before failures.", hood: "Asset register, preventive maintenance, work orders", screen: "workorder" },
  { title: "Health & safety", line: "Permits, inspections and incident reports in one audited place.", hood: "HSE module, approval workflows", screen: "checklist" },
  { title: "Document OCR", line: "Scanned documents become structured records, saving 20 hours of data entry a month.", hood: "Azure Document Intelligence, 9 document types", screen: "ocr" },
];
