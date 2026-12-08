import type { TabItem } from "../components/Tabs/tabs-logic";

export const items: TabItem[] = [
  { id: "overview", label: "Overview", content: "Account summary." },
  { id: "billing", label: "Billing", content: "Invoices and payment methods.", disabled: true },
  { id: "settings", label: "Settings", content: "Preferences." },
  { id: "security", label: "Security", content: "Passwords and sessions." },
];
