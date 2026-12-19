import { validateEnquiry, type EnquiryInput, type EnquiryResponse } from "@/lib/enquiry";
import { deliverEnquiry } from "@/lib/delivery";
import { rateLimit } from "@/lib/rate-limit";
import { site } from "@/lib/site";

const MIN_FILL_MS = 2500;

function json(body: EnquiryResponse, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const type = request.headers.get("content-type") ?? "";
  if (!type.includes("application/json")) {
    return json({ status: "error", message: "Unsupported request format." }, 415);
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 16_000) return json({ status: "error", message: "Request is too large." }, 413);

  let body: Partial<EnquiryInput>;
  try {
    body = (await request.json()) as Partial<EnquiryInput>;
  } catch {
    return json({ status: "error", message: "The request could not be read." }, 400);
  }

  // Honeypot or impossibly fast submission: accept silently without delivering,
  // so bots get no signal. Real users never fill the hidden field.
  const started = Number(body.startedAt);
  if ((body.website && String(body.website).trim() !== "") || (started && Date.now() - started < MIN_FILL_MS)) {
    return json({ status: "success" }, 200);
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (!rateLimit(ip)) {
    return json(
      {
        status: "rate_limited",
        message: "Too many enquiries were sent from this connection. Please try again later or contact us by phone.",
      },
      429,
    );
  }

  const result = validateEnquiry(body);
  if (!result.ok) return json({ status: "invalid", errors: result.errors }, 422);

  const delivery = await deliverEnquiry(result.data, site.url);
  if (delivery.delivered) return json({ status: "success" }, 200);

  if (delivery.reason === "not_configured") {
    return json(
      {
        status: "not_configured",
        message:
          "Online enquiries are not active yet, so your details have not been sent. Please call or message us on WhatsApp instead.",
      },
      503,
    );
  }
  return json(
    {
      status: "error",
      message: "We could not send your enquiry just now. Please try again, or call or message us on WhatsApp.",
    },
    502,
  );
}
