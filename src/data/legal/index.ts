import { legal } from "./company";
import { privacyPolicy } from "./privacy-policy";
import { refundAndCancellation } from "./refund-and-cancellation";
import { termsAndConditions } from "./terms-and-conditions";
import type { LegalDoc } from "./types";

export type { Clause, LegalDoc, LegalSlug, Section, Table } from "./types";

export const legalDocs: LegalDoc[] = [privacyPolicy, termsAndConditions, refundAndCancellation];

const PLACEHOLDER = /\[[^\]]+\]/g;

function placeholdersIn(doc: LegalDoc): string[] {
  const found = new Set<string>();
  const scan = (text: string) => text.match(PLACEHOLDER)?.forEach((m) => found.add(m));

  doc.summary.forEach(scan);
  for (const section of doc.sections) {
    scan(section.title);
    for (const clause of section.clauses) {
      if (typeof clause === "string") scan(clause);
      else if ("table" in clause) {
        clause.table.head.forEach(scan);
        clause.table.rows.flat().forEach(scan);
      } else {
        scan(clause.text);
        clause.items?.forEach(scan);
      }
    }
  }
  Object.values(legal).forEach((value) => typeof value === "string" && scan(value));
  return [...found];
}

export function getLegalDoc(slug: string): LegalDoc | undefined {
  const doc = legalDocs.find((d) => d.slug === slug);
  if (doc && legal.reviewed) {
    const left = placeholdersIn(doc);
    if (left.length > 0) {
      throw new Error(`${doc.title} still contains unfilled placeholders: ${left.join(", ")}`);
    }
  }
  return doc;
}