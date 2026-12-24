import { z } from "zod";

export const interests = ["Trek", "Mountaineering", "Private group", "Not sure yet"] as const;
export const windows = ["Spring (Mar-May)", "Monsoon (Jun-Aug)", "Autumn (Sep-Nov)", "Winter (Dec-Feb)", "Flexible"] as const;
export const groupSizes = ["Just me", "2 people", "3 to 5", "6 or more"] as const;
export const levels = [
  "First time trekking",
  "Some trekking experience",
  "Experienced trekker",
  "Climbing experience",
] as const;
export const methods = ["Email", "WhatsApp"] as const;

const choice = (list: readonly string[], message: string) =>
  z
    .string()
    .min(1, message)
    .refine((v) => list.includes(v), message);

export const stepShapes = [
  { interest: choice(interests, "Choose one to continue") },
  { route: z.string().trim().min(1, "Pick a route, or choose \"Not sure yet\"").max(120) },
  {
    window: choice(windows, "Choose when you would like to travel"),
    groupSize: choice(groupSizes, "Choose your group size"),
  },
  {
    experience: choice(levels, "Choose the option that fits you best"),
    notes: z.string().trim().max(1000, "Please keep this under 1,000 characters"),
  },
  {
    name: z.string().trim().min(2, "Please enter your name").max(80, "That name is too long"),
    email: z.string().trim().min(1, "Please enter your email").email("That email doesn't look right"),
    country: z.string().trim().min(2, "Please enter your country").max(60, "That looks too long"),
    phone: z.string().trim().max(30, "That number looks too long"),
    method: choice(methods, "Choose how you would like us to reply"),
  },
] as const;

const needsPhone = (d: { method: string; phone: string }) =>
  d.method !== "WhatsApp" || d.phone.replace(/\D/g, "").length >= 6;
const phoneIssue = { message: "Add your WhatsApp number so we can reach you", path: ["phone"] };

export const stepSchemas = [
  z.object(stepShapes[0]),
  z.object(stepShapes[1]),
  z.object(stepShapes[2]),
  z.object(stepShapes[3]),
  z.object(stepShapes[4]).refine(needsPhone, phoneIssue),
];

export const enquirySchema = z
  .object({
    ...stepShapes[0],
    ...stepShapes[1],
    ...stepShapes[2],
    ...stepShapes[3],
    ...stepShapes[4],
  })
  .refine(needsPhone, phoneIssue);

export type EnquiryData = z.infer<typeof enquirySchema>;

export const emptyEnquiry: EnquiryData = {
  interest: "",
  route: "",
  window: "",
  groupSize: "",
  experience: "",
  notes: "",
  name: "",
  email: "",
  country: "",
  phone: "",
  method: "Email",
};

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export const stepOfField = (field: string) => stepShapes.findIndex((shape) => field in shape);