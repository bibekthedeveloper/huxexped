import { getLegalDoc } from "@/data/legal";
import { renderLegalPdf } from "@/lib/legal-pdf";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) return new Response("Not found", { status: 404 });

  const pdf = await renderLegalPdf(doc);
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="hux-exped-${doc.slug}.pdf"`,
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}