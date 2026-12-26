import LegalDocument, { legalMetadata } from "@/components/legal/LegalDocument";

export const metadata = legalMetadata("refund-and-cancellation");

export default function Page() {
  return <LegalDocument slug="refund-and-cancellation" />;
}