"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  BOARD_OPTIONS,
  LIMITS,
  SERVICE_OPTIONS,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryInput,
  type EnquiryResponse,
} from "@/lib/enquiry";
import { Icon } from "./icons";
import { buttonClass } from "./ui";

const STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

type Fields = Omit<EnquiryInput, "startedAt" | "sourcePage">;
type Status = "idle" | "submitting" | "success" | "not_configured" | "error";

export type EnquiryFormProps = {
  defaultService?: string;
  sourcePage: string;
  deliveryConfigured: boolean;
  telHref: string;
  phoneLabel: string;
  whatsappHref: string | null;
  headingLevel?: "h2" | "h3";
};

const FIELD_ORDER: (keyof Fields)[] = ["name", "schoolName", "mobile", "email", "city", "state", "board", "service", "message", "consent"];

export function EnquiryForm({
  defaultService = "",
  sourcePage,
  deliveryConfigured,
  telHref,
  phoneLabel,
  whatsappHref,
}: EnquiryFormProps) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef<number>(0);
  const inFlight = useRef(false);

  const validDefault = SERVICE_OPTIONS.some((o) => o.value === defaultService) ? defaultService : "";
  const [values, setValues] = useState<Fields>({
    name: "", schoolName: "", mobile: "", email: "", city: "", state: "",
    board: "", service: validDefault, message: "", consent: false, website: "",
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");

  // Keep the preselected service in sync if the prop changes (e.g. URL param resolved).
  const [lastDefault, setLastDefault] = useState(validDefault);
  if (lastDefault !== validDefault) {
    setLastDefault(validDefault);
    if (validDefault) setValues((v) => ({ ...v, service: validDefault }));
  }

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (attempted) {
      const r = validateEnquiry({ ...next, sourcePage, startedAt: 0 });
      setErrors(r.ok ? {} : r.errors);
    }
  }

  function revealStatus() {
    const el = statusRef.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  function focusFirstError(errs: EnquiryErrors) {
    const first = FIELD_ORDER.find((k) => errs[k]);
    if (first) document.getElementById(id(first))?.focus();
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (inFlight.current) return; // prevents duplicate submissions
    setAttempted(true);

    const payload: EnquiryInput = { ...values, sourcePage, startedAt: startedAt.current };
    const check = validateEnquiry(payload);
    if (!check.ok) {
      setErrors(check.errors);
      setStatus("idle");
      focusFirstError(check.errors);
      return;
    }
    setErrors({});
    inFlight.current = true;
    setStatus("submitting");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as EnquiryResponse | null;
      if (!data) throw new Error("Bad response");

      if (data.status === "success") {
        setStatus("success");
        requestAnimationFrame(revealStatus);
      } else if (data.status === "invalid") {
        setErrors(data.errors);
        setStatus("idle");
        focusFirstError(data.errors);
      } else if (data.status === "not_configured") {
        setServerMessage(data.message);
        setStatus("not_configured");
        requestAnimationFrame(revealStatus);
      } else {
        setServerMessage(data.message);
        setStatus("error");
        requestAnimationFrame(revealStatus);
      }
    } catch {
      setServerMessage("We could not reach the server. Please check your connection and try again, or call or message us on WhatsApp.");
      setStatus("error");
      requestAnimationFrame(revealStatus);
    } finally {
      inFlight.current = false;
    }
  }

  function reset() {
    setValues((v) => ({ ...v, name: "", schoolName: "", mobile: "", email: "", city: "", state: "", board: "", message: "", consent: false, service: validDefault }));
    setAttempted(false);
    setErrors({});
    setStatus("idle");
    startedAt.current = Date.now();
  }

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-navy-100 bg-white p-8 text-center outline-none sm:p-10"
      >
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-navy-50 text-navy-700">
          <Icon name="check" className="size-7" />
        </span>
        <h3 className="mt-5 font-serif text-2xl font-semibold">Thank you. Your enquiry has been sent.</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink-muted">
          We will review the details you shared and contact you on the mobile number provided to discuss your school&apos;s
          requirement and possible next steps.
        </p>
        <p className="mt-4 text-sm text-ink-muted">
          Need to speak sooner? Call{" "}
          <a href={telHref} className="font-semibold text-navy-700 underline underline-offset-4">
            {phoneLabel}
          </a>
          .
        </p>
        <button type="button" onClick={reset} className={buttonClass("secondary", "md", "mt-6")}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";
  const errorCount = Object.keys(errors).length;

  const inputCls = (k: keyof Fields) =>
    `mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-[0.97rem] text-ink placeholder:text-ink-muted/60 shadow-[inset_0_1px_2px_rgb(15_35_72/0.04)] transition-colors focus:outline-none focus-visible:outline-none focus:ring-4 ${
      errors[k] ? "border-red-600 focus:border-red-700 focus:ring-red-100" : "border-line hover:border-navy-700/40 focus:border-navy-700 focus:ring-navy-100"
    }`;

  const label = (k: keyof Fields, text: string, required = true) => (
    <label htmlFor={id(k)} className="block text-sm font-semibold text-navy-900">
      {text}
      {required ? (
        <span className="text-red-700" aria-hidden="true"> *</span>
      ) : (
        <span className="ml-1 font-normal text-ink-muted">(optional)</span>
      )}
    </label>
  );

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={id(k) + "-err"} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700">
        <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
        {errors[k]}
      </p>
    ) : null;

  const a11y = (k: keyof Fields, hintId?: string) => ({
    id: id(k),
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": [errors[k] ? id(k) + "-err" : "", hintId ?? ""].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={submitting} className="space-y-5">
      {!deliveryConfigured && (
        <div className="flex gap-3 rounded-xl border border-saffron-200 bg-saffron-50 p-4 text-sm leading-relaxed text-ink">
          <Icon name="info" className="mt-0.5 size-5 shrink-0 text-saffron-700" />
          <p>
            <strong className="font-semibold">Online enquiries are being set up.</strong> Until they are active, the
            quickest way to reach us is to{" "}
            <a href={telHref} className="font-semibold text-navy-700 underline underline-offset-4">
              call {phoneLabel}
            </a>
            {whatsappHref && (
              <>
                {" "}or{" "}
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy-700 underline underline-offset-4">
                  message us on WhatsApp
                </a>
              </>
            )}
            .
          </p>
        </div>
      )}

      {attempted && errorCount > 0 && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          Please correct {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`} below.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("name", "Your name")}
          <input type="text" autoComplete="name" maxLength={LIMITS.name} value={values.name} onChange={(e) => update("name", e.target.value)} className={inputCls("name")} {...a11y("name")} />
          {err("name")}
        </div>
        <div>
          {label("schoolName", "School name")}
          <input type="text" autoComplete="organization" maxLength={LIMITS.schoolName} value={values.schoolName} onChange={(e) => update("schoolName", e.target.value)} className={inputCls("schoolName")} {...a11y("schoolName")} />
          {err("schoolName")}
        </div>
        <div>
          {label("mobile", "Mobile number")}
          <input type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="10-digit mobile number" value={values.mobile} onChange={(e) => update("mobile", e.target.value)} className={inputCls("mobile")} {...a11y("mobile", id("mobile-hint"))} />
          <p id={id("mobile-hint")} className="mt-1.5 text-xs text-ink-muted">
            Outside India? Include the country code, e.g. +971…
          </p>
          {err("mobile")}
        </div>
        <div>
          {label("email", "Email address", false)}
          <input type="email" autoComplete="email" maxLength={LIMITS.email} value={values.email} onChange={(e) => update("email", e.target.value)} className={inputCls("email")} {...a11y("email")} />
          {err("email")}
        </div>
        <div>
          {label("city", "School city / district")}
          <input type="text" autoComplete="address-level2" maxLength={LIMITS.city} value={values.city} onChange={(e) => update("city", e.target.value)} className={inputCls("city")} {...a11y("city")} />
          {err("city")}
        </div>
        <div>
          {label("state", "State")}
          <input type="text" list={id("states")} autoComplete="address-level1" maxLength={LIMITS.state} value={values.state} onChange={(e) => update("state", e.target.value)} className={inputCls("state")} {...a11y("state")} />
          <datalist id={id("states")}>
            {STATES.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
          {err("state")}
        </div>
        <div>
          {label("board", "Current board / status")}
          <select value={values.board} onChange={(e) => update("board", e.target.value)} className={inputCls("board") + " appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2324478B%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10"} {...a11y("board")}>
            <option value="">Select…</option>
            {BOARD_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          {err("board")}
        </div>
        <div>
          {label("service", "Service required")}
          <select value={values.service} onChange={(e) => update("service", e.target.value)} className={inputCls("service") + " appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2324478B%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10"} {...a11y("service")}>
            <option value="">Select…</option>
            {SERVICE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          {err("service")}
        </div>
      </div>

      <div>
        {label("message", "Briefly describe your requirement", false)}
        <textarea rows={4} maxLength={LIMITS.message} value={values.message} onChange={(e) => update("message", e.target.value)} className={inputCls("message") + " resize-y"} {...a11y("message")} />
        {err("message")}
      </div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Leave this field empty</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update("website", e.target.value)} />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => update("consent", e.target.checked)}
            className={`mt-0.5 size-5 shrink-0 rounded border accent-navy-700 ${errors.consent ? "border-red-600" : "border-line"}`}
            {...a11y("consent")}
          />
          <label htmlFor={id("consent")} className="text-sm leading-relaxed text-ink">
            I have read the{" "}
            <Link href="/privacy-policy" className="font-semibold text-navy-700 underline underline-offset-4" target="_blank">
              Privacy Policy
            </Link>{" "}
            and agree to be contacted by Swastik Consultancy about this enquiry.<span className="text-red-700" aria-hidden="true"> *</span>
          </label>
        </div>
        {err("consent")}
      </div>

      {(status === "error" || status === "not_configured") && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900 outline-none">
          <p className="font-semibold">Your enquiry has not been sent.</p>
          <p className="mt-1">{serverMessage}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={telHref} className={buttonClass("secondary", "md")}>
              <Icon name="phone" className="size-4" /> Call {phoneLabel}
            </a>
            {whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "md")}>
                <Icon name="chat" className="size-4" /> WhatsApp
              </a>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          <span className="text-red-700" aria-hidden="true">*</span> Required field
        </p>
        <button type="submit" disabled={submitting} className={buttonClass("primary", "lg", "w-full sm:w-auto")}>
          {submitting ? (
            <>
              <Icon name="spinner" className="size-5 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send enquiry <Icon name="arrow" className="size-[1.1rem]" />
            </>
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">{submitting ? "Sending your enquiry" : ""}</p>
    </form>
  );
}
