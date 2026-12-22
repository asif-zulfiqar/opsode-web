"use client";

import { useId, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { earlyAccess, type EarlyAccessField } from "@/content/earlyAccess";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Led } from "@/components/ui/Led";

const { form } = earlyAccess;
const messages: Partial<Record<EarlyAccessField, string>> = form.errors;
const fields: Record<EarlyAccessField, { label: string; autoComplete?: string; placeholder?: string }> = form.fields;

type Errors = Partial<Record<EarlyAccessField, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const ORDER: EarlyAccessField[] = [
  "firstName",
  "lastName",
  "workEmail",
  "phoneNumber",
  "companyProjectName",
  "primaryUseCase",
  "monthlyCallVolume",
  "anythingElse",
];
const REQUIRED = new Set<EarlyAccessField>(form.required);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Same rule as the current opsode.com form, after spaces, dashes and brackets are removed. */
const PHONE = /^\+?\d+$/;

const normalisePhone = (value: string) => value.replace(/[\s().-]/g, "");

/** Error for one field, or undefined when it is valid. */
function check(name: EarlyAccessField, raw: string): string | undefined {
  const value = raw.trim();
  if (!value) return REQUIRED.has(name) ? messages[name] : undefined;
  if (name === "workEmail" && !EMAIL.test(value)) return messages.workEmail;
  if (name === "phoneNumber" && !PHONE.test(normalisePhone(value))) return messages.phoneNumber;
  return undefined;
}

function validate(data: FormData): Errors {
  const errors: Errors = {};
  for (const name of ORDER) {
    const error = check(name, String(data.get(name) ?? ""));
    if (error) errors[name] = error;
  }
  return errors;
}

/**
 * Recessed cream well set into the espresso panel: a darker top lip and a
 * hairline edge, like a field cut into a hardware faceplate.
 */
const well =
  "block w-full rounded-[10px] bg-cream px-4 text-[16px] text-espresso placeholder:text-cocoa shadow-[inset_0_2px_0_rgb(30_22_18/0.16),inset_0_0_0_1px_rgb(30_22_18/0.4),0_1px_0_rgb(255_255_255/0.07)] transition-[background-color,box-shadow] duration-150 hover:bg-bone focus:bg-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-invalid:shadow-[inset_0_2px_0_rgb(30_22_18/0.16),inset_0_0_0_2px_var(--color-signal),0_1px_0_rgb(255_255_255/0.07)]";

/** Early-access request: posts the same JSON as the current opsode.com hero form. */
export function EarlyAccessForm() {
  const id = useId();
  const sentRef = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState<string>(form.failed);
  const [sentTo, setSentTo] = useState("");

  const fieldId = (name: EarlyAccessField) => `${id}-${name}`;
  const errorId = (name: EarlyAccessField) => `${id}-${name}-error`;

  const setError = (name: EarlyAccessField, error: string | undefined) =>
    setErrors((current) => (current[name] === error ? current : { ...current, [name]: error }));

  // Inline validation: a field is checked when you leave it, and once it shows
  // an error it is checked again as you type, so the error clears as soon as
  // the value is fixed.
  const onBlur = (event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = event.target.name as EarlyAccessField;
    const value = event.target.value;
    // Leaving an empty required field you never typed in is not an error yet.
    if (!value.trim() && !errors[name]) return;
    setError(name, check(name, value));
  };
  const onChange = (event: FormEvent<HTMLFormElement>) => {
    const target = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    const name = target.name as EarlyAccessField;
    if (target instanceof HTMLSelectElement) setError(name, check(name, target.value));
    else if (errors[name]) setError(name, check(name, target.value));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    const found = validate(data);
    setErrors(found);

    const first = ORDER.find((name) => found[name]);
    if (first) {
      formEl.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const payload = {
      ...Object.fromEntries(ORDER.map((name) => [name, String(data.get(name) ?? "").trim()])),
      phoneNumber: normalisePhone(String(data.get("phoneNumber") ?? "")),
      [form.honeypot]: String(data.get(form.honeypot) ?? ""),
      isEnterprise: form.isEnterprise,
    };

    setStatus("sending");
    try {
      const response = await fetch(form.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: unknown } | null;
        setFailure(typeof body?.error === "string" ? body.error : form.failed);
        setStatus("failed");
        return;
      }
      setSentTo(payload.workEmail as string);
      setStatus("sent");
      requestAnimationFrame(() => sentRef.current?.focus());
    } catch {
      setFailure(form.failed);
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col justify-center px-1 py-6">
        <Led tone="live" size={10} />
        <h3 ref={sentRef} tabIndex={-1} className="mt-5 font-display text-[34px] leading-none font-medium tracking-[-0.03em] outline-none sm:text-[40px]">
          {form.sent.title}
        </h3>
        <p className="mt-3 max-w-[420px] text-[17px] leading-[1.6] text-tan">{form.sent.body(sentTo)}</p>
      </div>
    );
  }

  const describe = (name: EarlyAccessField) => (errors[name] ? errorId(name) : undefined);

  const field = ({ name, children, className }: { name: EarlyAccessField; children: ReactNode; className?: string }) => (
    <div className={className}>
      <div className="mb-2 flex items-center gap-2">
        <label htmlFor={fieldId(name)} className="font-mono text-[11.5px] leading-4 tracking-[0.06em] text-tan uppercase">
          {fields[name].label}
          {!REQUIRED.has(name) && <span className="normal-case tracking-normal"> ({form.optional})</span>}
        </label>
        <Led tone={errors[name] ? "signal" : "off"} size={6} className="ml-auto" />
      </div>
      {children}
      {errors[name] && (
        <p id={errorId(name)} className="mt-2 text-[14px] leading-5 text-signal">
          {errors[name]}
        </p>
      )}
    </div>
  );

  const input = (name: EarlyAccessField, type = "text", extra?: { inputMode?: "tel" | "email" }) => (
    <input
      id={fieldId(name)}
      name={name}
      type={type}
      inputMode={extra?.inputMode}
      required={REQUIRED.has(name)}
      autoComplete={fields[name].autoComplete}
      placeholder={fields[name].placeholder}
      aria-invalid={errors[name] ? true : undefined}
      aria-describedby={describe(name)}
      onBlur={onBlur}
      className={cn(well, "h-[50px]")}
    />
  );

  const select = (name: "primaryUseCase" | "monthlyCallVolume", options: string[]) => (
    <div className="relative">
      <select
        id={fieldId(name)}
        name={name}
        required
        defaultValue=""
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={describe(name)}
        onBlur={onBlur}
        className={cn(well, "h-[50px] cursor-pointer appearance-none pr-11 invalid:text-cocoa")}
      >
        <option value="" disabled>
          {fields[name].placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <svg aria-hidden="true" focusable="false" width="12" height="8" viewBox="0 0 12 8" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-cocoa">
        <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} onChange={onChange} aria-busy={status === "sending"} className="grid gap-5">
      {/* Honeypot, kept from the current form: people never see or fill it. */}
      <input type="text" name={form.honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
        {field({ name: "firstName", children: input("firstName") })}
        {field({ name: "lastName", children: input("lastName") })}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
        {field({ name: "workEmail", children: input("workEmail", "email", { inputMode: "email" }) })}
        {field({ name: "phoneNumber", children: input("phoneNumber", "tel", { inputMode: "tel" }) })}
      </div>
      {field({ name: "companyProjectName", children: input("companyProjectName") })}
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
        {field({ name: "primaryUseCase", children: select("primaryUseCase", form.useCases) })}
        {field({ name: "monthlyCallVolume", children: select("monthlyCallVolume", form.volumes) })}
      </div>
      {field({
        name: "anythingElse",
        children: (
          <textarea
            id={fieldId("anythingElse")}
            name="anythingElse"
            rows={3}
            placeholder={fields.anythingElse.placeholder}
            onBlur={onBlur}
            className={cn(well, "min-h-[104px] resize-y py-3 leading-[1.5]")}
          />
        ),
      })}

      <div className="mt-1">
        <Button type="submit" disabled={status === "sending"} className="w-full disabled:cursor-progress disabled:opacity-80">
          {status === "sending" ? form.sending : form.submit}
        </Button>
        <p role="status" aria-live="polite" className="mt-3 text-[14.5px] leading-5 text-signal empty:hidden">
          {status === "failed" ? failure : ""}
        </p>
      </div>
    </form>
  );
}
