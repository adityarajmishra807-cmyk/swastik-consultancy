/**
 * Enquiry form definition and validation, shared by the browser form and the
 * server route so both apply identical rules (PRD section 5.1).
 */

export const BOARD_OPTIONS = [
  { value: "cbse", label: "CBSE" },
  { value: "up-board", label: "UP Board" },
  { value: "other", label: "Other board" },
  { value: "new-school", label: "New school" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const SERVICE_OPTIONS = [
  { value: "new-affiliation", label: "New Affiliation" },
  { value: "extension", label: "Extension" },
  { value: "section-increase-upgradation", label: "Section Increase & Upgradation" },
  { value: "society-trust-change", label: "Society or Trust Change" },
  { value: "inspection-preparation", label: "Inspection Preparation" },
  { value: "board-transition", label: "Board Transition" },
  { value: "not-sure", label: "Not sure" },
] as const;

export type BoardValue = (typeof BOARD_OPTIONS)[number]["value"];
export type ServiceValue = (typeof SERVICE_OPTIONS)[number]["value"];

export const LIMITS = {
  name: 80,
  schoolName: 140,
  email: 120,
  city: 80,
  state: 60,
  message: 1200,
} as const;

export type EnquiryInput = {
  name: string;
  schoolName: string;
  mobile: string;
  email: string;
  city: string;
  state: string;
  board: string;
  service: string;
  message: string;
  consent: boolean;
  /** hidden metadata */
  sourcePage: string;
  /** honeypot — must be empty */
  website: string;
  /** ms timestamp when the form was rendered (bot timing check) */
  startedAt: number;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export type CleanEnquiry = {
  name: string;
  schoolName: string;
  mobile: string;
  email: string | null;
  city: string;
  state: string;
  board: BoardValue;
  boardLabel: string;
  service: ServiceValue;
  serviceLabel: string;
  message: string | null;
  sourcePage: string;
};

const collapse = (v: unknown, max: number) =>
  String(v ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim()
    .slice(0, max);

/**
 * Accepts Indian mobile numbers (10 digits starting 6-9, optional +91 / 0
 * prefix) and international numbers written with a leading "+" (8-15 digits).
 * Returns a normalised E.164-style string or null.
 */
export function normaliseMobile(raw: string): string | null {
  const trimmed = raw.trim();
  if (!/^[+\d][\d\s\-().]*$/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, "");
  const hasPlus = trimmed.startsWith("+");

  if (hasPlus) {
    if (digits.startsWith("91")) {
      const local = digits.slice(2);
      return /^[6-9]\d{9}$/.test(local) ? `+91${local}` : null;
    }
    return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
  }
  let local = digits;
  if (local.length === 11 && local.startsWith("0")) local = local.slice(1);
  if (local.length === 12 && local.startsWith("91")) local = local.slice(2);
  return /^[6-9]\d{9}$/.test(local) ? `+91${local}` : null;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(
  input: Partial<EnquiryInput>,
): { ok: true; data: CleanEnquiry } | { ok: false; errors: EnquiryErrors } {
  const errors: EnquiryErrors = {};

  const name = collapse(input.name, LIMITS.name);
  const schoolName = collapse(input.schoolName, LIMITS.schoolName);
  const mobileRaw = collapse(input.mobile, 25);
  const email = collapse(input.email, LIMITS.email);
  const city = collapse(input.city, LIMITS.city);
  const state = collapse(input.state, LIMITS.state);
  const board = collapse(input.board, 30);
  const service = collapse(input.service, 40);
  const message = String(input.message ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, LIMITS.message);
  const sourcePage = collapse(input.sourcePage, 200) || "/";

  if (name.length < 2) errors.name = "Please enter your name.";
  if (schoolName.length < 2) errors.schoolName = "Please enter the school name.";

  const mobile = mobileRaw ? normaliseMobile(mobileRaw) : null;
  if (!mobileRaw) errors.mobile = "Please enter a mobile number.";
  else if (!mobile)
    errors.mobile =
      "Enter a valid 10-digit Indian mobile number, or an international number starting with +.";

  if (email && !EMAIL_RE.test(email)) errors.email = "Please enter a valid email address, or leave it blank.";

  if (city.length < 2) errors.city = "Please enter the school's city or district.";
  if (state.length < 2) errors.state = "Please enter the state.";

  const boardOpt = BOARD_OPTIONS.find((o) => o.value === board);
  if (!boardOpt) errors.board = "Please select the current board or status.";

  const serviceOpt = SERVICE_OPTIONS.find((o) => o.value === service);
  if (!serviceOpt) errors.service = "Please select the service you need.";

  if (input.consent !== true)
    errors.consent = "Please confirm you have read the Privacy Policy and agree to be contacted.";

  if (Object.keys(errors).length > 0 || !boardOpt || !serviceOpt || !mobile) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      schoolName,
      mobile,
      email: email || null,
      city,
      state,
      board: boardOpt.value,
      boardLabel: boardOpt.label,
      service: serviceOpt.value,
      serviceLabel: serviceOpt.label,
      message: message || null,
      sourcePage: sourcePage.startsWith("/") ? sourcePage : "/",
    },
  };
}

/** Response contract between /api/enquiry and the form. */
export type EnquiryResponse =
  | { status: "success" }
  | { status: "invalid"; errors: EnquiryErrors }
  | { status: "not_configured"; message: string }
  | { status: "rate_limited"; message: string }
  | { status: "error"; message: string };
