"use client";

import { CheckCircleIcon, CheckIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contact, routeOptions } from "@/data/contact";
import {
  emptyEnquiry,
  fieldErrors,
  groupSizes,
  levels,
  methods,
  stepOfField,
  stepSchemas,
  windows,
  type EnquiryData,
} from "@/lib/enquiry";
import { ChoiceGroup, SelectField, TextAreaField, TextField } from "./FormFields";

const DRAFT_KEY = "hux-enquiry-draft";

const steps = [
  { label: "Interest", title: "What are you dreaming of?", hint: "Choose the kind of journey that excites you most." },
  { label: "Route", title: "Which route has caught your eye?", hint: "Pick one, or let us suggest something." },
  { label: "Dates and group", title: "When, and with whom?", hint: "A rough idea is perfectly fine." },
  { label: "Experience", title: "Tell us about your experience", hint: "This helps us choose the right pace and support." },
  { label: "Your details", title: "Where should we send your plan?", hint: "We will reply personally. No spam, ever." },
] as const;

const interestOptions = [
  { value: "Trek", description: "Walk remote valleys and high passes" },
  { value: "Mountaineering", description: "Climb a 6,000 or 7,000 metre peak" },
  { value: "Private group", description: "A custom journey for your own group" },
  { value: "Not sure yet", description: "Help me choose" },
];

const levelDescriptions: Record<string, string> = {
  "First time trekking": "New to multi-day walking",
  "Some trekking experience": "Comfortable on long days",
  "Experienced trekker": "Done high-altitude routes",
  "Climbing experience": "Used crampons and ropes",
};

type Draft = { step: number; data: EnquiryData };

function readDraft(): Draft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Draft>;
    if (typeof parsed.step !== "number" || !parsed.data) return null;
    return {
      step: Math.min(Math.max(parsed.step, 0), steps.length - 1),
      data: { ...emptyEnquiry, ...parsed.data },
    };
  } catch {
    return null;
  }
}

const slide = {
  enter: (d: number) => ({ opacity: 0, x: d * 32 }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: d * -32 }),
};

export default function EnquiryForm({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const [draft] = useState(readDraft);
  const [step, setStep] = useState(draft?.step ?? 0);
  const [direction, setDirection] = useState(1);
  const [data, setData] = useState<EnquiryData>(draft?.data ?? emptyEnquiry);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [honeypot, setHoneypot] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);

  const sent = status === "sent";
  const last = step === steps.length - 1;
  const progress = sent ? 1 : (step + 1) / steps.length;

  // Save progress for this browser session so closing the form never loses answers
  useEffect(() => {
    if (sent) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ step, data }));
    } catch {}
  }, [step, data, sent]);

  const set = (key: keyof EnquiryData) => (value: string) => {
    setData((d) => ({ ...d, [key]: value, ...(key === "interest" ? { route: "" } : {}) }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  const focusField = (key: string) => requestAnimationFrame(() => document.getElementById(`enq-${key}`)?.focus());

  const submit = async () => {
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, company: honeypot }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string> };
      if (res.ok && json.ok) {
        try {
          sessionStorage.removeItem(DRAFT_KEY);
        } catch {}
        setStatus("sent");
        return;
      }
      if (res.status === 422 && json.errors) {
        const key = Object.keys(json.errors)[0];
        const target = stepOfField(key);
        setErrors(json.errors);
        if (target >= 0) setStep(target);
        setStatus("idle");
        focusField(key);
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  const next = () => {
    if (status === "sending") return;
    const result = stepSchemas[step].safeParse(data);
    if (!result.success) {
      const errs = fieldErrors(result.error);
      setErrors(errs);
      focusField(Object.keys(errs)[0]);
      return;
    }
    setErrors({});
    setStatus("idle");
    if (last) {
      void submit();
      return;
    }
    setDirection(1);
    setStep(step + 1);
  };

  const back = () => {
    setErrors({});
    setDirection(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const jump = (i: number) => {
    if (i >= step || sent) return;
    setErrors({});
    setDirection(-1);
    setStep(i);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    next();
  };

  const routeGroups =
    data.interest === "Trek"
      ? (["Treks"] as const)
      : data.interest === "Mountaineering"
        ? (["Mountaineering"] as const)
        : (["Treks", "Mountaineering"] as const);

  const firstName = data.name.trim().split(" ")[0];
  const pick = (v: string) => ({ value: v });

  return (
    <div className="grid h-full lg:grid-cols-[5fr_7fr]">
      {/* Left: brand panel and step list (desktop) */}
      <aside className="relative hidden overflow-hidden bg-ink p-12 text-snow lg:flex lg:flex-col lg:justify-between xl:p-16">
        <Image src="/images/about-bg.jpeg" alt="" fill sizes="40vw" className="object-cover opacity-20" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-b from-ink/60 via-ink/30 to-ink/80" />

        <div className="relative">
          <p className="font-logo text-3xl">
            HUX-<span className="text-brass">EXPED</span>
          </p>
          <p className="mt-12 font-display text-5xl leading-[1.05] font-bold xl:text-6xl">
            Plan your <span className="text-brass">journey</span>
          </p>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-snow/70">
            A few quick questions, and we will shape a plan around your dates, pace and experience.
          </p>

          <ol className="mt-10 space-y-1">
            {steps.map((s, i) => {
              const done = sent || i < step;
              const current = !sent && i === step;
              return (
                <li key={s.label}>
                  <button
                    type="button"
                    disabled={!(i < step) || sent}
                    onClick={() => jump(i)}
                    aria-current={current ? "step" : undefined}
                    className="flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors duration-300 enabled:cursor-pointer enabled:hover:bg-snow/5 disabled:cursor-default"
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full border-2 text-xs font-bold transition-colors duration-300 ${
                        done
                          ? "border-brass bg-brass text-ink"
                          : current
                            ? "border-brass text-brass"
                            : "border-snow/25 text-snow/45"
                      }`}
                    >
                      {done ? <CheckIcon size={14} weight="bold" /> : i + 1}
                    </span>
                    <span
                      className={`text-sm font-semibold ${current ? "text-snow" : done ? "text-snow/80" : "text-snow/45"}`}
                    >
                      {s.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="relative space-y-1 text-sm text-snow/70">
          <p>
            Prefer to write?{" "}
            <a href={`mailto:${contact.email}`} className="font-semibold text-snow underline-offset-4 hover:underline">
              {contact.email}
            </a>
          </p>
          <p>We reply {contact.replyTime}.</p>
        </div>
      </aside>

      {/* Right: the form */}
      <form noValidate onSubmit={onSubmit} className="relative flex min-h-0 flex-col">
        <div className="flex items-center justify-between gap-4 px-5 pt-4 md:px-10 md:pt-6">
          <p className="font-logo text-xl lg:hidden">
            HUX-<span className="text-bronze">EXPED</span>
          </p>
          <p className="hidden text-xs font-semibold tracking-[0.2em] text-ink/60 uppercase lg:block">
            {sent ? "Enquiry sent" : `Step ${step + 1} of ${steps.length}`}
          </p>
          <p className="text-xs font-semibold tracking-[0.2em] text-ink/60 uppercase lg:hidden">
            {sent ? "Sent" : `${step + 1} / ${steps.length}`}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-ink/15 transition-colors duration-300 hover:bg-ink hover:text-snow"
          >
            <XIcon size={20} weight="bold" />
          </button>
        </div>

        <div className="mt-4 px-5 md:px-10">
          <div
            role="progressbar"
            aria-label="Enquiry progress"
            aria-valuemin={0}
            aria-valuemax={steps.length}
            aria-valuenow={sent ? steps.length : step + 1}
            className="h-1 w-full overflow-hidden rounded-full bg-ink/10"
          >
            <motion.div
              className="h-full origin-left rounded-full bg-bronze"
              initial={false}
              animate={{ scaleX: progress }}
              transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 md:px-10">
          <div className="mx-auto flex min-h-full max-w-xl flex-col justify-center py-8 md:py-10">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  onAnimationComplete={() => heading.current?.focus({ preventScroll: true })}
                >
                  <CheckCircleIcon size={56} weight="fill" className="text-bronze" aria-hidden />
                  <h2
                    ref={heading}
                    tabIndex={-1}
                    id="enq-title"
                    className="mt-6 font-display text-4xl leading-tight font-bold outline-none md:text-5xl"
                  >
                    Thank you{firstName ? `, ${firstName}` : ""}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink/70">
                    We have your enquiry. A member of our team will reply by{" "}
                    {data.method === "WhatsApp" ? "WhatsApp" : "email"} {contact.replyTime}.
                  </p>
                  <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10 text-sm">
                    {[
                      ["Journey", data.interest],
                      ["Route", data.route],
                      ["When", data.window],
                      ["Group", data.groupSize],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-6 py-3">
                        <dt className="text-ink/55">{k}</dt>
                        <dd className="text-right font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={onClose}
                      className="cursor-pointer rounded-full bg-ink px-10 py-4 text-xs font-bold tracking-[0.15em] text-snow uppercase transition-colors duration-300 hover:bg-brass hover:text-ink"
                    >
                      Close
                    </button>
                    {contact.whatsapp && (
                      <a
                        href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hello HUX-EXPED, I just sent an enquiry.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold underline underline-offset-4 hover:text-bronze"
                      >
                        Message us on WhatsApp
                      </a>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={step}
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onAnimationComplete={() => heading.current?.focus({ preventScroll: true })}
                >
                  <h2
                    ref={heading}
                    tabIndex={-1}
                    className="font-display text-3xl leading-tight font-bold outline-none md:text-5xl"
                  >
                    {steps[step].title}
                  </h2>
                  <p className="mt-3 text-base text-ink/65">{steps[step].hint}</p>

                  <div className="mt-8 space-y-8">
                    {step === 0 && (
                      <ChoiceGroup
                        name="interest"
                        legend="Type of journey"
                        hideLegend
                        variant="cards"
                        options={interestOptions}
                        value={data.interest}
                        onChange={set("interest")}
                        error={errors.interest}
                      />
                    )}

                    {step === 1 && (
                      <SelectField name="route" label="Route" value={data.route} onChange={set("route")} error={errors.route}>
                        <option value="" disabled>
                          Choose a route
                        </option>
                        {routeGroups.map((g) => (
                          <optgroup key={g} label={g}>
                            {routeOptions[g].map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                        <option value="Not sure yet">Not sure yet, suggest something for me</option>
                      </SelectField>
                    )}

                    {step === 2 && (
                      <>
                        <ChoiceGroup
                          name="window"
                          legend="When would you like to travel?"
                          options={windows.map(pick)}
                          value={data.window}
                          onChange={set("window")}
                          error={errors.window}
                        />
                        <ChoiceGroup
                          name="groupSize"
                          legend="How many people?"
                          options={groupSizes.map(pick)}
                          value={data.groupSize}
                          onChange={set("groupSize")}
                          error={errors.groupSize}
                        />
                      </>
                    )}

                    {step === 3 && (
                      <>
                        <ChoiceGroup
                          name="experience"
                          legend="Your experience"
                          hideLegend
                          variant="cards"
                          options={levels.map((v) => ({ value: v, description: levelDescriptions[v] }))}
                          value={data.experience}
                          onChange={set("experience")}
                          error={errors.experience}
                        />
                        <TextAreaField
                          name="notes"
                          label="Anything else we should know?"
                          optional
                          placeholder="Dates, fitness, interests, questions..."
                          value={data.notes}
                          onChange={set("notes")}
                          error={errors.notes}
                        />
                      </>
                    )}

                    {step === 4 && (
                      <>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <TextField
                            name="name"
                            label="Full name"
                            autoComplete="name"
                            value={data.name}
                            onChange={set("name")}
                            error={errors.name}
                          />
                          <TextField
                            name="country"
                            label="Country"
                            autoComplete="country-name"
                            value={data.country}
                            onChange={set("country")}
                            error={errors.country}
                          />
                        </div>
                        <TextField
                          name="email"
                          label="Email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          value={data.email}
                          onChange={set("email")}
                          error={errors.email}
                        />
                        <TextField
                          name="phone"
                          label="Phone or WhatsApp"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          optional={data.method !== "WhatsApp"}
                          hint={data.method === "WhatsApp" ? "Include your country code." : undefined}
                          value={data.phone}
                          onChange={set("phone")}
                          error={errors.phone}
                        />
                        <ChoiceGroup
                          name="method"
                          legend="How should we reply?"
                          options={methods.map(pick)}
                          value={data.method}
                          onChange={set("method")}
                          error={errors.method}
                        />
                        <input
                          type="text"
                          name="company"
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                          className="absolute left-[-9999px] h-px w-px opacity-0"
                        />
                        <p className="text-xs leading-relaxed text-ink/55">
                          By sending this enquiry you agree that we may contact you about your trip. Please see our{" "}
                          <a
                            href="/privacy-policy"
                            target="_blank"
                            rel="noopener"
                            className="underline underline-offset-2 hover:text-bronze"
                          >
                            Privacy Policy
                          </a>{" "}
                          and{" "}
                          <a
                            href="/terms-and-conditions"
                            target="_blank"
                            rel="noopener"
                            className="underline underline-offset-2 hover:text-bronze"
                          >
                            Terms and Conditions
                          </a>
                          . We never share your details.
                        </p>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {!sent && (
          <div className="border-t border-ink/10 bg-snow/90 px-5 py-4 backdrop-blur-md md:px-10 md:py-5">
            <div className="mx-auto max-w-xl">
              {status === "error" && (
                <p role="alert" className="mb-3 text-sm font-medium text-[#b42318]">
                  We could not send your enquiry just now. Please try again, or email us at{" "}
                  <a href={`mailto:${contact.email}`} className="underline">
                    {contact.email}
                  </a>
                  .
                </p>
              )}
              <div className="flex items-center justify-between gap-4">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={back}
                    className="cursor-pointer text-sm font-semibold underline-offset-4 hover:text-bronze hover:underline"
                  >
                    Back
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="cursor-pointer rounded-full bg-ink px-10 py-4 text-xs font-bold tracking-[0.15em] text-snow uppercase transition-colors duration-300 hover:bg-brass hover:text-ink disabled:cursor-wait disabled:opacity-70"
                >
                  {last ? (status === "sending" ? "Sending" : "Send my enquiry") : "Continue"}
                </button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}