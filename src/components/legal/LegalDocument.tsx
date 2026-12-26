import type { Metadata } from "next";
import Link from "next/link";
import { legal } from "@/data/legal/company";
import { getLegalDoc, legalDocs, type Clause, type LegalSlug, type Table } from "@/data/legal";
import { formatDate, parseInline } from "@/lib/legal-text";
import LegalActions from "./LegalActions";
import NavTone from "./NavTone";

export function legalMetadata(slug: LegalSlug): Metadata {
  const doc = getLegalDoc(slug)!;
  return { title: doc.title, description: doc.description, alternates: { canonical: `/${slug}` } };
}

function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((part, i) =>
        part.type === "bold" ? (
          <strong key={i}>{part.value}</strong>
        ) : part.type === "placeholder" && !legal.reviewed ? (
          <mark key={i} className="bg-yellow-200 px-0.5 text-black">
            {part.value}
          </mark>
        ) : (
          <span key={i}>{part.value}</span>
        ),
      )}
    </>
  );
}

function LegalTable({ table }: { table: Table }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[32rem] border-collapse border border-black text-left text-sm leading-6">
        {table.caption && <caption className="mb-2 text-left text-sm font-semibold">{table.caption}</caption>}
        <thead>
          <tr>
            {table.head.map((h) => (
              <th key={h} scope="col" className="border border-black bg-neutral-100 px-3 py-2 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className="border border-black px-3 py-2 align-top">
                  <Inline text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Clauses({ clauses, sectionNo }: { clauses: Clause[]; sectionNo: number }) {
  let n = 0;
  return (
    <div className="mt-5 space-y-4">
      {clauses.map((clause, i) => {
        if (typeof clause === "object" && "table" in clause) return <LegalTable key={i} table={clause.table} />;
        n += 1;
        const text = typeof clause === "string" ? clause : clause.text;
        const items = typeof clause === "string" ? undefined : clause.items;
        return (
          <div key={i} className="grid grid-cols-[3rem_1fr] gap-x-3 md:grid-cols-[3.5rem_1fr]">
            <p className="font-semibold tabular-nums">
              {sectionNo}.{n}
            </p>
            <div>
              <p>
                <Inline text={text} />
              </p>
              {items && (
                <ol className="mt-3 space-y-2">
                  {items.map((item, k) => (
                    <li key={k} className="grid grid-cols-[2rem_1fr]">
                      <span>({String.fromCharCode(97 + k)})</span>
                      <span>
                        <Inline text={item} />
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function LegalDocument({ slug }: { slug: LegalSlug }) {
  const doc = getLegalDoc(slug)!;
  const others = legalDocs.filter((d) => d.slug !== slug);

  const toc = (
    <ol className="space-y-2 text-sm leading-5">
      {doc.sections.map((s, i) => (
        <li key={s.id} className="grid grid-cols-[1.75rem_1fr]">
          <span className="tabular-nums">{i + 1}.</span>
          <a href={`#${s.id}`} className="underline-offset-2 hover:underline">
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );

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
    <article id="top" className="min-h-svh bg-white text-black">
      <NavTone />
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-24 md:px-8 md:pt-36">
        <header className="max-w-3xl border-b border-black pb-8">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase">{legal.brand} · Legal</p>
          <h1 className="mt-4 font-display text-4xl leading-tight font-bold md:text-6xl">{doc.title}</h1>
          <p className="mt-4 text-base leading-7">{doc.description}</p>

          <dl className="mt-6 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-3">
            <div>
              <dt className="font-semibold">Version</dt>
              <dd>{doc.version}</dd>
            </div>
            <div>
              <dt className="font-semibold">Effective date</dt>
              <dd>
                <time dateTime={doc.effective}>{formatDate(doc.effective)}</time>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Last updated</dt>
              <dd>
                <time dateTime={doc.updated}>{formatDate(doc.updated)}</time>
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <LegalActions slug={doc.slug} />
          </div>

          {!legal.reviewed && (
            <p role="note" className="mt-6 border border-black p-3 text-sm leading-6">
              <strong>Draft for legal review.</strong> This document has not yet been reviewed by a qualified lawyer.
              Highlighted [bracketed] items must be completed before publication.
            </p>
          )}
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
          <aside data-no-print className="lg:sticky lg:top-28 lg:max-h-[calc(100svh-8rem)] lg:self-start lg:overflow-y-auto">
            <nav aria-label="Contents">
              <details className="border border-black p-4 lg:hidden">
                <summary className="cursor-pointer text-sm font-semibold">Contents</summary>
                <div className="mt-4">{toc}</div>
              </details>
              <div className="hidden lg:block">
                <p className="mb-3 text-xs font-semibold tracking-[0.25em] uppercase">Contents</p>
                {toc}
              </div>
            </nav>
          </aside>

          <div className="max-w-3xl text-[0.95rem] leading-7 md:text-base md:leading-7">
            <section aria-labelledby="key-points" className="border border-black p-5 md:p-6">
              <h2 id="key-points" className="font-display text-xl font-bold md:text-2xl">
                Key points in plain English
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {doc.summary.map((point) => (
                  <li key={point}>
                    <Inline text={point} />
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm">
                This summary is only a guide. It is not part of the {doc.title.toLowerCase()} and does not replace the
                full text below, which prevails if there is any difference.
              </p>
            </section>

            {doc.sections.map((section, i) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="mt-12 scroll-mt-28">
                <h2 id={`${section.id}-title`} className="font-display text-2xl leading-tight font-bold md:text-3xl">
                  {i + 1}. {section.title}
                </h2>
                <Clauses clauses={section.clauses} sectionNo={i + 1} />
              </section>
            ))}

            <section aria-labelledby="company-details" className="mt-16 border-t border-black pt-8">
              <h2 id="company-details" className="font-display text-2xl font-bold md:text-3xl">
                Company and contact details
              </h2>
              <dl className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-[12rem_1fr]">
                {companyRows.map(([label, value]) => (
                  <div key={label} className="contents">
                    <dt className="font-semibold">{label}</dt>
                    <dd>
                      <Inline text={value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="version-history" className="mt-12">
              <h2 id="version-history" className="font-display text-2xl font-bold md:text-3xl">
                Version history
              </h2>
              <div className="mt-4">
                <LegalTable
                  table={{
                    head: ["Version", "Date", "Change"],
                    rows: doc.history.map((h) => [h.version, formatDate(h.date), h.change]),
                  }}
                />
              </div>
            </section>

            <nav data-no-print aria-label="Related documents" className="mt-12 border-t border-black pt-8">
              <p className="text-xs font-semibold tracking-[0.25em] uppercase">Related documents</p>
              <ul className="mt-3 space-y-2">
                {others.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/${d.slug}`} className="underline underline-offset-4 hover:no-underline">
                      {d.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm">
                <a href="#top" className="underline underline-offset-4 hover:no-underline">
                  Back to top
                </a>
              </p>
            </nav>
          </div>
        </div>
      </div>
    </article>
  );
}