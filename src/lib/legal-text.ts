export type InlinePart = { type: "text" | "bold" | "placeholder"; value: string };

// **bold** for defined terms, [brackets] for values still to be confirmed
export function parseInline(text: string): InlinePart[] {
  return text
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\])/g)
    .filter(Boolean)
    .map((part): InlinePart => {
      if (part.startsWith("**") && part.endsWith("**")) return { type: "bold", value: part.slice(2, -2) };
      if (part.startsWith("[") && part.endsWith("]")) return { type: "placeholder", value: part };
      return { type: "text", value: part };
    });
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");