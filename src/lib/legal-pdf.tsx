import { Document, Page, renderToBuffer, StyleSheet, Text, View } from "@react-pdf/renderer";
import { legal } from "@/data/legal/company";
import type { Clause, LegalDoc, Table } from "@/data/legal/types";
import { formatDate, parseInline } from "@/lib/legal-text";

const s = StyleSheet.create({
  page: { paddingTop: 72, paddingBottom: 64, paddingHorizontal: 56, fontFamily: "Helvetica", fontSize: 10, lineHeight: 1.5, color: "#000" },
  header: { position: "absolute", top: 28, left: 56, right: 56, flexDirection: "row", justifyContent: "space-between", fontSize: 8, color: "#444", borderBottomWidth: 0.5, borderBottomColor: "#999", paddingBottom: 6 },
  footer: { position: "absolute", bottom: 28, left: 56, right: 56, textAlign: "center", fontSize: 8, color: "#444" },
  brand: { fontSize: 9, fontFamily: "Helvetica-Bold", letterSpacing: 2, marginBottom: 8 },
  title: { fontSize: 24, fontFamily: "Helvetica-Bold", marginBottom: 8 },
  meta: { fontSize: 9, color: "#333", marginBottom: 2 },
  note: { borderWidth: 1, borderColor: "#000", padding: 8, marginTop: 12, fontSize: 9 },
  h2: { fontSize: 13, fontFamily: "Helvetica-Bold", marginTop: 18, marginBottom: 8 },
  row: { flexDirection: "row", marginBottom: 6 },
  num: { width: 34, fontFamily: "Helvetica-Bold" },
  grow: { flex: 1 },
  itemRow: { flexDirection: "row", marginTop: 3 },
  letter: { width: 22 },
  bold: { fontFamily: "Helvetica-Bold" },
  bullet: { flexDirection: "row", marginTop: 3 },
  bulletMark: { width: 12 },
  table: { borderWidth: 0.75, borderColor: "#000", marginTop: 4, marginBottom: 8 },
  tableRow: { flexDirection: "row", borderBottomWidth: 0.75, borderBottomColor: "#000" },
  headRow: { backgroundColor: "#eeeeee" },
  cell: { padding: 4, fontSize: 9, borderRightWidth: 0.75, borderRightColor: "#000" },
  caption: { fontFamily: "Helvetica-Bold", fontSize: 9, marginTop: 4 },
});

function Rich({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((part, i) => (
        <Text key={i} style={part.type === "bold" ? s.bold : undefined}>
          {part.value}
        </Text>
      ))}
    </>
  );
}

function PdfTable({ table }: { table: Table }) {
  const cols = table.head.length;
  const flexFor = (i: number) => (i === 0 && cols === 2 ? 0.8 : 1);
  return (
    <View>
      {table.caption && <Text style={s.caption}>{table.caption}</Text>}
      <View style={s.table}>
        <View style={[s.tableRow, s.headRow]} wrap={false}>
          {table.head.map((h, i) => (
            <View key={h} style={[s.cell, { flex: flexFor(i) }]}>
              <Text style={s.bold}>{h}</Text>
            </View>
          ))}
        </View>
        {table.rows.map((row, r) => (
          <View key={r} style={s.tableRow} wrap={false}>
            {row.map((cell, i) => (
              <View key={i} style={[s.cell, { flex: flexFor(i) }]}>
                <Text>
                  <Rich text={cell} />
                </Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

function PdfClauses({ clauses, sectionNo }: { clauses: Clause[]; sectionNo: number }) {
  let n = 0;
  return (
    <View>
      {clauses.map((clause, i) => {
        if (typeof clause === "object" && "table" in clause) return <PdfTable key={i} table={clause.table} />;
        n += 1;
        const text = typeof clause === "string" ? clause : clause.text;
        const items = typeof clause === "string" ? undefined : clause.items;
        return (
          <View key={i} style={s.row}>
            <Text style={s.num}>
              {sectionNo}.{n}
            </Text>
            <View style={s.grow}>
              <Text>
                <Rich text={text} />
              </Text>
              {items?.map((item, k) => (
                <View key={k} style={s.itemRow}>
                  <Text style={s.letter}>({String.fromCharCode(97 + k)})</Text>
                  <Text style={s.grow}>
                    <Rich text={item} />
                  </Text>
                </View>
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
}

function LegalPdf({ doc }: { doc: LegalDoc }) {
  const companyRows: [string, string][] = [
    ["Company", legal.legalName],
    ["Trading name", legal.brand],
    ["Registered office", legal.address],
    ["Registration number", legal.registrationNo],
    ["Tax number", legal.taxNo],
    ["Tourism licence number", legal.licenceNo],
    ["Email", legal.email],
    ["Telephone", legal.phone],
  ];

  return (
    <Document title={`${legal.brand} ${doc.title}`} author={legal.brand} subject={doc.description}>
      <Page size="A4" style={s.page}>
        <View fixed style={s.header}>
          <Text>
            {legal.brand} | {doc.title}
          </Text>
          <Text>Version {doc.version}</Text>
        </View>
        <Text
          fixed
          style={s.footer}
          render={({ pageNumber, totalPages }) => `${doc.title} | Page ${pageNumber} of ${totalPages}`}
        />

        <Text style={s.brand}>{legal.brand.toUpperCase()} | LEGAL</Text>
        <Text style={s.title}>{doc.title}</Text>
        <Text style={s.meta}>Version {doc.version}</Text>
        <Text style={s.meta}>Effective date: {formatDate(doc.effective)}</Text>
        <Text style={s.meta}>Last updated: {formatDate(doc.updated)}</Text>
        {!legal.reviewed && (
          <Text style={s.note}>
            DRAFT FOR LEGAL REVIEW. This document has not yet been reviewed by a qualified lawyer. Items in [brackets]
            must be completed before publication.
          </Text>
        )}

        <Text style={s.h2}>Key points in plain English</Text>
        {doc.summary.map((point) => (
          <View key={point} style={s.bullet}>
            <Text style={s.bulletMark}>-</Text>
            <Text style={s.grow}>
              <Rich text={point} />
            </Text>
          </View>
        ))}
        <Text style={[s.meta, { marginTop: 6 }]}>
          This summary is only a guide and does not replace the full text, which prevails if there is any difference.
        </Text>

        {doc.sections.map((section, i) => (
          <View key={section.id}>
            <Text style={s.h2} minPresenceAhead={60}>
              {i + 1}. {section.title}
            </Text>
            <PdfClauses clauses={section.clauses} sectionNo={i + 1} />
          </View>
        ))}

        <Text style={s.h2} minPresenceAhead={80}>
          Company and contact details
        </Text>
        {companyRows.map(([label, value]) => (
          <View key={label} style={s.itemRow}>
            <Text style={[s.bold, { width: 130 }]}>{label}</Text>
            <Text style={s.grow}>{value}</Text>
          </View>
        ))}

        <Text style={s.h2} minPresenceAhead={80}>
          Version history
        </Text>
        <PdfTable
          table={{
            head: ["Version", "Date", "Change"],
            rows: doc.history.map((h) => [h.version, formatDate(h.date), h.change]),
          }}
        />
      </Page>
    </Document>
  );
}

export async function renderLegalPdf(doc: LegalDoc): Promise<Buffer> {
  return renderToBuffer(<LegalPdf doc={doc} />);
}