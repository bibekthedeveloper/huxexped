"use client";

import { CaretDownIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

const inputBase =
  "w-full rounded-xl border-2 bg-white px-4 py-3.5 text-base text-ink outline-none transition-colors duration-300 placeholder:text-ink/40 focus:border-bronze";
const inputState = (error?: string) => (error ? "border-[#b42318]" : "border-ink/15 hover:border-ink/30");
const labelClass = "mb-2 flex items-baseline justify-between text-sm font-semibold text-ink";

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-medium text-[#b42318]">
      {error}
    </p>
  );
}

type Option = { value: string; description?: string };

export function ChoiceGroup({
  name,
  legend,
  hideLegend,
  options,
  value,
  onChange,
  error,
  variant = "chips",
}: {
  name: string;
  legend: string;
  hideLegend?: boolean;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  variant?: "chips" | "cards";
}) {
  const errorId = `enq-${name}-error`;
  return (
    <fieldset
      id={`enq-${name}`}
      tabIndex={-1}
      aria-describedby={error ? errorId : undefined}
      className="min-w-0 outline-none"
    >
      <legend className={hideLegend ? "sr-only" : "mb-3 text-sm font-semibold text-ink"}>{legend}</legend>
      <div className={variant === "cards" ? "grid gap-3 sm:grid-cols-2" : "flex flex-wrap gap-2.5"}>
        {options.map((o) => (
          <label key={o.value} className="group relative block cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            {variant === "cards" ? (
              <span className="flex h-full flex-col rounded-2xl border-2 border-ink/10 bg-white p-4 pr-12 transition-colors duration-300 group-hover:border-ink/30 group-has-[:checked]:border-bronze group-has-[:checked]:bg-bronze/5 group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-brass md:p-5 md:pr-14">
                <span className="font-display text-xl leading-tight font-bold text-ink">{o.value}</span>
                {o.description && <span className="mt-1 text-sm text-ink/60">{o.description}</span>}
                <span
                  aria-hidden
                  className="absolute top-4 right-4 grid size-6 place-items-center rounded-full border-2 border-ink/20 transition-colors duration-300 group-has-[:checked]:border-bronze group-has-[:checked]:bg-bronze md:top-5 md:right-5"
                >
                  <span className="size-2 rounded-full bg-snow opacity-0 transition-opacity duration-300 group-has-[:checked]:opacity-100" />
                </span>
              </span>
            ) : (
              <span className="inline-flex items-center rounded-full border-2 border-ink/10 bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors duration-300 group-hover:border-ink/30 group-has-[:checked]:border-bronze group-has-[:checked]:bg-bronze group-has-[:checked]:text-snow group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-brass">
                {o.value}
              </span>
            )}
          </label>
        ))}
      </div>
      <ErrorText id={errorId} error={error} />
    </fieldset>
  );
}

export function TextField({
  name,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  inputMode,
  hint,
  optional,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel";
  hint?: string;
  optional?: boolean;
}) {
  const id = `enq-${name}`;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {optional && <span className="text-xs font-normal text-ink/50">Optional</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={`${inputBase} ${inputState(error)}`}
      />
      {hint && !error && (
        <p id={hintId} className="mt-2 text-xs text-ink/55">
          {hint}
        </p>
      )}
      <ErrorText id={errorId} error={error} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  value,
  onChange,
  error,
  children,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  children: ReactNode;
}) {
  const id = `enq-${name}`;
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`${inputBase} ${inputState(error)} appearance-none pr-12`}
        >
          {children}
        </select>
        <CaretDownIcon
          aria-hidden
          size={18}
          weight="bold"
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink/60"
        />
      </div>
      <ErrorText id={errorId} error={error} />
    </div>
  );
}

export function TextAreaField({
  name,
  label,
  value,
  onChange,
  error,
  placeholder,
  optional,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  optional?: boolean;
}) {
  const id = `enq-${name}`;
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {optional && <span className="text-xs font-normal text-ink/50">Optional</span>}
      </label>
      <textarea
        id={id}
        name={name}
        rows={4}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${inputBase} ${inputState(error)} resize-none`}
      />
      <ErrorText id={errorId} error={error} />
    </div>
  );
}