"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { enterprise } from "@/content/enterprise";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Led } from "@/components/ui/Led";

const { form } = enterprise.contact;
const { fields, errors: messages } = form;

type FieldName = "name" | "email" | "company" | "volume" | "message";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const REQUIRED: Exclude<FieldName, "message">[] = ["name", "email", "company", "volume"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  for (const name of REQUIRED) {
    const value = String(data.get(name) ?? "").trim();
    if (!value || (name === "email" && !EMAIL.test(value))) errors[name] = messages[name];
  }
  return errors;
}

const control =
  "block w-full rounded-[12px] border border-bark bg-roast px-4 text-[16px] text-cream placeholder:text-tan transition-colors duration-150 hover:border-umber focus:border-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-invalid:border-signal";

/** Talk to sales: name, work email, company, call volume and an optional message. */
export function SalesForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState("");

  const fieldId = (name: FieldName) => `${id}-${name}`;
  const errorId = (name: FieldName) => `${id}-${name}-error`;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    const found = validate(data);
    setErrors(found);

    const first = REQUIRED.find((name) => found[name]);
    if (first) {
      formEl.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      if (!form.endpoint) throw new Error("Form endpoint not set");
      const response = await fetch(form.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setSentTo(String(data.get("email")));
      setStatus("sent");
      requestAnimationFrame(() => sentRef.current?.focus());
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex h-full flex-col justify-center rounded-[20px] bg-roast p-7 shadow-[inset_0_0_0_1px_var(--color-bark)] sm:p-9">
        <Led tone="live" size={10} />
        <h3 ref={sentRef} tabIndex={-1} className="mt-5 font-display text-[34px] leading-none font-medium tracking-[-0.03em] outline-none">
          {form.sent.title}
        </h3>
        <p className="mt-3 text-[17px] leading-[1.6] text-tan">{form.sent.body(sentTo)}</p>
      </div>
    );
  }

  const label = (name: FieldName, optional = false) => (
    <label htmlFor={fieldId(name)} className="mb-2 block text-[14.5px] leading-5 font-medium text-oat">
      {fields[name].label}
      {optional && <span className="font-normal text-tan"> ({form.optional})</span>}
    </label>
  );

  const error = (name: FieldName) =>
    errors[name] ? (
      <p id={errorId(name)} className="mt-2 text-[14px] leading-5 text-signal">
        {errors[name]}
      </p>
    ) : null;

  const describe = (name: FieldName) => (errors[name] ? errorId(name) : undefined);

  const input = (name: "name" | "email" | "company", type = "text") => (
    <div>
      {label(name)}
      <input
        id={fieldId(name)}
        name={name}
        type={type}
        required
        autoComplete={fields[name].autoComplete}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={describe(name)}
        className={cn(control, "h-[52px]")}
      />
      {error(name)}
    </div>
  );

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-busy={status === "sending"} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {input("name")}
        {input("email", "email")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {input("company")}
        <div>
          {label("volume")}
          <div className="relative">
            <select
              id={fieldId("volume")}
              name="volume"
              required
              defaultValue=""
              aria-invalid={errors.volume ? true : undefined}
              aria-describedby={describe("volume")}
              className={cn(control, "h-[52px] appearance-none pr-11 invalid:text-tan")}
            >
              <option value="" disabled>
                {fields.volume.placeholder}
              </option>
              {form.volumes.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <svg aria-hidden="true" focusable="false" width="12" height="8" viewBox="0 0 12 8" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-tan">
              <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          {error("volume")}
        </div>
      </div>
      <div>
        {label("message", true)}
        <textarea
          id={fieldId("message")}
          name="message"
          rows={4}
          placeholder={fields.message.placeholder}
          className={cn(control, "min-h-[128px] resize-y py-3.5 leading-[1.5]")}
        />
      </div>

      <div className="mt-1 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" disabled={status === "sending"} className="disabled:cursor-progress disabled:opacity-80 max-sm:w-full">
          {status === "sending" ? form.sending : form.submit}
        </Button>
        <p role="status" aria-live="polite" className="text-[14.5px] leading-5 text-signal empty:hidden">
          {status === "failed" ? form.failed : ""}
        </p>
      </div>
    </form>
  );
}
