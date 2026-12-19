import Link from "next/link";
import type { ReactNode } from "react";
import type { Faq, Service } from "@/content/services";
import { formatPhone, telHref, whatsappEnabled, whatsappHref } from "@/lib/contact-links";
import { site } from "@/lib/site";
import { Icon } from "./icons";
import { ButtonAnchor, ButtonLink } from "./ui";

/** Decorative sun-ray motif derived from the logo. Purely presentational. */
export function RayMotif({ className = "" }: { className?: string }) {
  const rays = Array.from({ length: 23 }, (_, i) => {
    const angle = Math.PI + (i / 22) * Math.PI; // half circle, top
    const long = i % 2 === 0;
    const r1 = 150;
    const r2 = long ? 238 : 205;
    const x1 = 250 + r1 * Math.cos(angle);
    const y1 = 250 + r1 * Math.sin(angle);
    const x2 = 250 + r2 * Math.cos(angle);
    const y2 = 250 + r2 * Math.sin(angle);
    return { x1, y1, x2, y2, long };
  });
  return (
    <svg viewBox="0 0 500 260" aria-hidden="true" focusable="false" className={className} fill="none">
      <path d="M120 250a130 130 0 0 1 260 0" stroke="currentColor" strokeWidth="2" className="text-saffron-500" opacity=".5" />
      <path d="M135 250a115 115 0 0 1 230 0" stroke="currentColor" strokeWidth="1" className="text-navy-700" opacity=".25" />
      {rays.map((r, i) => (
        <line
          key={i}
          x1={r.x1.toFixed(1)}
          y1={r.y1.toFixed(1)}
          x2={r.x2.toFixed(1)}
          y2={r.y2.toFixed(1)}
          stroke="currentColor"
          strokeWidth={r.long ? 2 : 1.25}
          strokeLinecap="round"
          className="text-saffron-500"
          opacity={r.long ? 0.55 : 0.35}
        />
      ))}
    </svg>
  );
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${site.url}${c.href === "/" ? "" : c.href}` } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-muted">
        {all.map((c, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="text-navy-700/30">/</span>}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="hover:text-navy-900 hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-navy-900">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-navy-50">
      <RayMotif className="pointer-events-none absolute -top-6 -right-24 hidden w-[34rem] opacity-60 md:block" />
      <div className="container-page relative py-12 sm:py-16 lg:py-20">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 max-w-3xl animate-rise">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-4 font-serif text-[2.3rem] leading-[1.1] font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          {lead && <p className="mt-6 text-lg leading-relaxed text-ink-muted sm:text-xl">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function ServiceCard({ service, index }: { service: Service; index?: number }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-7 shadow-card transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-navy-700/30 hover:shadow-lift"
    >
      <div className="flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700 ring-1 ring-navy-100 transition-colors group-hover:bg-navy-700 group-hover:text-white">
          <Icon name={service.icon} className="size-6" />
        </span>
        {typeof index === "number" && (
          <span className="font-serif text-sm text-ink-muted" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
      <h3 className="mt-6 text-xl font-bold text-navy-900">{service.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-ink-muted">{service.cardSummary}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
        Learn more<span className="sr-only"> about {service.title}</span>
        <Icon name="arrow" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function FaqList({ faqs, headingLevel = "h3" }: { faqs: Faq[]; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="faq-item group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-6 py-5 sm:px-7">
            <H className="text-[1.05rem] font-bold text-navy-900">{f.q}</H>
            <span className="faq-icon mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-700 transition-transform duration-200">
              <Icon name="plus" className="size-4" />
            </span>
          </summary>
          <p className="-mt-1 px-6 pb-6 leading-relaxed text-ink-muted sm:px-7 sm:pr-20">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ContactActions({
  serviceName,
  tone = "dark",
  hideConsultation = false,
}: {
  serviceName?: string;
  tone?: "dark" | "light";
  hideConsultation?: boolean;
}) {
  const onDark = tone === "dark";
  return (
    <div className="flex flex-wrap gap-3">
      {!hideConsultation && (
        <ButtonLink href="/contact" variant={onDark ? "light" : "primary"} size="lg" iconAfter="arrow">
          Request a Consultation
        </ButtonLink>
      )}
      <ButtonAnchor
        href={telHref()}
        size="lg"
        icon="phone"
        className={onDark ? "border border-white/30 text-white hover:bg-white/10" : ""}
        variant={onDark ? "ghost" : "secondary"}
        aria-label={`Call ${formatPhone()}`}
      >
        Call {formatPhone()}
      </ButtonAnchor>
      {whatsappEnabled && (
        <ButtonAnchor
          href={whatsappHref(serviceName)}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
          icon="chat"
          className={onDark ? "border border-white/30 text-white hover:bg-white/10" : ""}
          variant={onDark ? "ghost" : "secondary"}
        >
          WhatsApp<span className="sr-only"> (opens in a new tab)</span>
        </ButtonAnchor>
      )}
    </div>
  );
}

export function CtaBand({
  title = "Discuss your school's requirement",
  body = "Share a few details about your school and what you are planning. We will get in touch to understand your situation and talk through possible next steps.",
  serviceName,
}: {
  title?: string;
  body?: string;
  serviceName?: string;
}) {
  return (
    <section className="container-page py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-navy-900 px-7 py-12 sm:px-12 sm:py-14 lg:px-16">
        <RayMotif className="pointer-events-none absolute -right-20 -bottom-10 w-[30rem] opacity-40" />
        <div className="relative grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-saffron-200 uppercase">
              <span className="h-0.5 w-7 rounded-full bg-saffron-500" /> Get in touch
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-navy-100/85">{body}</p>
          </div>
          <div className="lg:justify-self-end">
            <ContactActions serviceName={serviceName} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Disclaimer({ children }: { children?: ReactNode }) {
  return (
    <aside
      aria-label="Important note"
      className="flex gap-4 rounded-[var(--radius-card)] border border-line bg-navy-50 p-6 text-[0.95rem] leading-relaxed text-ink"
    >
      <Icon name="shield" className="mt-0.5 size-6 shrink-0 text-navy-700" />
      <div>
        {children ?? (
          <p>
            <strong className="font-semibold text-navy-900">Please note:</strong> Swastik Consultancy is an independent
            consultancy and is not part of CBSE or any government body. Final requirements and decisions depend on the
            current official CBSE rules and the competent authority. Requirements can change, so please refer to the
            latest{" "}
            <Link href="/resources#official-sources" className="font-semibold text-navy-700 underline underline-offset-4">
              official CBSE directions and bye-laws
            </Link>
            .
          </p>
        )}
      </div>
    </aside>
  );
}

/** Sticky contact bar on small screens so a contact action is always reachable. */
export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
      <div className={`grid gap-2 ${whatsappEnabled ? "grid-cols-[1fr_1fr_1.4fr]" : "grid-cols-[1fr_1.4fr]"}`}>
        <a
          href={telHref()}
          className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-navy-700/25 text-sm font-semibold text-navy-800"
          aria-label={`Call ${formatPhone()}`}
        >
          <Icon name="phone" className="size-4" /> Call
        </a>
        {whatsappEnabled && (
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-navy-700/25 text-sm font-semibold text-navy-800"
          >
            <Icon name="chat" className="size-4" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        <Link
          href="/contact"
          className="flex h-11 items-center justify-center rounded-full bg-navy-700 text-sm font-semibold text-white"
        >
          Enquire now
        </Link>
      </div>
    </div>
  );
}
