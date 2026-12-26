export type LegalSlug = "privacy-policy" | "terms-and-conditions" | "refund-and-cancellation";

export type Table = { caption?: string; head: string[]; rows: string[][] };

export type Clause = string | { text: string; items?: string[] } | { table: Table };

export type Section = { id: string; title: string; clauses: Clause[] };

export type LegalDoc = {
  slug: LegalSlug;
  title: string;
  description: string;
  version: string;
  effective: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  summary: string[];
  sections: Section[];
  history: { version: string; date: string; change: string }[];
};