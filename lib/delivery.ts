import "server-only";
import type { CleanEnquiry } from "./enquiry";

/**
 * Lead delivery. Two real integrations are supported; whichever is configured
 * through environment variables is used. If neither is configured the site
 * reports "not configured" honestly — it never pretends a lead was delivered.
 *
 *  1. Webhook (any approved lead endpoint: Zapier, Make, Google Apps Script,
 *     a CRM inbound URL, etc.)
 *       LEAD_WEBHOOK_URL          required
 *       LEAD_WEBHOOK_SECRET       optional, sent as `X-Webhook-Secret`
 *
 *  2. Email via Resend (https://resend.com) HTTP API
 *       RESEND_API_KEY            required
 *       ENQUIRY_TO_EMAIL          required, comma-separated recipients
 *       ENQUIRY_FROM_EMAIL        required, a sender on a domain verified in Resend
 *
 *  If both are configured, both are attempted; the submission succeeds if at
 *  least one destination accepts it.
 */

export type DeliveryMode = "webhook" | "email";

export function configuredModes(): DeliveryMode[] {
  const modes: DeliveryMode[] = [];
  if (process.env.LEAD_WEBHOOK_URL) modes.push("webhook");
  if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL && process.env.ENQUIRY_FROM_EMAIL)
    modes.push("email");
  return modes;
}

export function isDeliveryConfigured(): boolean {
  return configuredModes().length > 0;
}

type Payload = CleanEnquiry & { submittedAt: string; site: string };

async function sendWebhook(p: Payload): Promise<void> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.LEAD_WEBHOOK_SECRET) headers["X-Webhook-Secret"] = process.env.LEAD_WEBHOOK_SECRET;
  const res = await fetch(process.env.LEAD_WEBHOOK_URL as string, {
    method: "POST",
    headers,
    body: JSON.stringify({ type: "school_enquiry", ...p }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function rows(p: Payload): [string, string][] {
  return [
    ["Contact person", p.name],
    ["School", p.schoolName],
    ["Mobile", p.mobile],
    ["Email", p.email ?? "—"],
    ["City / district", p.city],
    ["State", p.state],
    ["Current board / status", p.boardLabel],
    ["Service required", p.serviceLabel],
    ["Message", p.message ?? "—"],
    ["Submitted from page", p.sourcePage],
    ["Submitted at (UTC)", p.submittedAt],
  ];
}

async function sendEmail(p: Payload): Promise<void> {
  const to = (process.env.ENQUIRY_TO_EMAIL as string)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const r = rows(p);
  const text = r.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:Arial,sans-serif;color:#183568">New school enquiry</h2>
<table cellpadding="8" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
${r
  .map(
    ([k, v]) =>
      `<tr><td style="border-bottom:1px solid #e5e9f0;color:#4f5d73;vertical-align:top"><strong>${esc(k)}</strong></td><td style="border-bottom:1px solid #e5e9f0;white-space:pre-wrap">${esc(v)}</td></tr>`,
  )
  .join("\n")}
</table>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL,
      to,
      subject: `New enquiry: ${p.schoolName} (${p.serviceLabel})`,
      text,
      html,
      ...(p.email ? { reply_to: p.email } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Email provider responded ${res.status}`);
}

export async function deliverEnquiry(
  data: CleanEnquiry,
  siteUrl: string,
): Promise<{ delivered: true } | { delivered: false; reason: "not_configured" | "failed" }> {
  const modes = configuredModes();
  if (modes.length === 0) return { delivered: false, reason: "not_configured" };

  const payload: Payload = { ...data, submittedAt: new Date().toISOString(), site: siteUrl };
  const results = await Promise.allSettled(
    modes.map((m) => (m === "webhook" ? sendWebhook(payload) : sendEmail(payload))),
  );
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[enquiry] ${modes[i]} delivery failed:`, r.reason);
  });
  return results.some((r) => r.status === "fulfilled")
    ? { delivered: true }
    : { delivered: false, reason: "failed" };
}
