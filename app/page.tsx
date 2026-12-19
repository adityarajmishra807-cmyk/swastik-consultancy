import Link from "next/link";
import { EnquiryPanel } from "@/components/enquiry-panel";
import { Icon, type IconKey } from "@/components/icons";
import { ContactActions, FaqList, RayMotif, ServiceCard } from "@/components/sections";
import { ButtonLink, SectionHeading, TextLink } from "@/components/ui";
import { generalFaqs } from "@/content/general";
import { services } from "@/content/services";
import { formatPhone, telHref, whatsappEnabled, whatsappHref } from "@/lib/contact-links";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "CBSE Affiliation & School Development Guidance",
    description:
      "Swastik Consultancy is an independent consultancy guiding schools on new CBSE affiliation, extension, upgradation, society or trust change, inspection preparation and UP Board to CBSE transition.",
    path: "/",
  }),
  title: { absolute: "Swastik Consultancy | CBSE Affiliation & School Development Guidance" },
};

const situations: { text: string; slug: string }[] = [
  { text: "We are planning a new CBSE school", slug: "new-affiliation" },
  { text: "Our affiliation period is coming to an end", slug: "extension" },
  { text: "We need more sections or Classes XI–XII", slug: "section-increase-upgradation" },
  { text: "Our managing trust or society is changing", slug: "society-trust-change" },
  { text: "We have a CBSE inspection coming up", slug: "inspection-preparation" },
  { text: "We want to move from UP Board to CBSE", slug: "board-transition" },
];

const audiences: { icon: IconKey; title: string; body: string }[] = [
  {
    icon: "affiliation",
    title: "School owners and promoters",
    body: "Exploring a new CBSE affiliation or a move from another board, and wanting to understand the process before committing.",
  },
  {
    icon: "compass",
    title: "Principals and directors",
    body: "Managing extension, additional sections, upgradation or day-to-day compliance with CBSE requirements.",
  },
  {
    icon: "trust",
    title: "Trusts and management bodies",
    body: "Considering a change in the society, trust or company that manages the school.",
  },
  {
    icon: "doc",
    title: "Administrators and coordinators",
    body: "Preparing documents, facilities and staff records for review or inspection.",
  },
];

const approach: { icon: IconKey; title: string; body: string }[] = [
  {
    icon: "doc",
    title: "Documentation guidance",
    body: "Help understanding which records, certificates and approvals are likely to be relevant, and organising them clearly.",
  },
  {
    icon: "inspection",
    title: "Inspection preparation",
    body: "Structured preparation across library, laboratories, staff records, building and other standards.",
  },
  {
    icon: "book",
    title: "Grounded in official sources",
    body: "Guidance that points back to the current CBSE Affiliation Bye-Laws, circulars and the SARAS portal, not hearsay.",
  },
  {
    icon: "shield",
    title: "Honest about what we do",
    body: "We provide guidance and preparation support. Decisions rest with CBSE, and we never promise approvals or outcomes.",
  },
];

const steps = [
  {
    title: "Share your school's details",
    body: "Tell us your school's name, location, current board or status and what you are planning, through the form, a call or WhatsApp.",
  },
  {
    title: "Discuss your requirement",
    body: "We talk through your situation, the relevant CBSE requirements and the questions your team has.",
  },
  {
    title: "Receive guidance and next steps",
    body: "You receive clear guidance on preparation and possible next steps, and can decide what support, if any, you need.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-50">
        <RayMotif className="pointer-events-none absolute -top-10 left-1/2 hidden w-[56rem] -translate-x-[8%] opacity-50 lg:block" />
        <div className="container-page relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16 lg:py-24">
          <div className="animate-rise">
            <p className="eyebrow">Independent CBSE affiliation guidance</p>
            <h1 className="mt-5 font-serif text-[2.6rem] leading-[1.06] font-semibold tracking-tight sm:text-6xl lg:text-[4.1rem]">
              Clear guidance for every stage of your school&apos;s{" "}
              <span className="relative whitespace-nowrap text-navy-700">
                CBSE journey
                <svg aria-hidden="true" viewBox="0 0 300 12" className="absolute -bottom-2 left-0 w-full text-saffron-500" preserveAspectRatio="none">
                  <path d="M2 9C80 3 200 2 298 6" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl">
              Swastik Consultancy helps school owners, principals and management teams understand CBSE requirements and
              prepare for affiliation, extension, upgradation, management changes and inspections.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg" iconAfter="arrow">
                Request a Consultation
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary" size="lg">
                Explore Services
              </ButtonLink>
            </div>
            <p className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.95rem] text-ink-muted">
              <span>Prefer to talk?</span>
              <a href={telHref()} className="inline-flex items-center gap-2 font-semibold text-navy-800 hover:underline">
                <Icon name="phone" className="size-4 text-saffron-600" /> {formatPhone()}
              </a>
              {whatsappEnabled && (
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-navy-800 hover:underline"
                >
                  <Icon name="chat" className="size-4 text-saffron-600" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </p>
          </div>

          <div className="animate-rise-delay">
            <div className="rounded-[1.75rem] bg-navy-900 p-2 shadow-lift">
              <div className="rounded-[1.4rem] border border-white/10 px-6 pt-7 pb-4 sm:px-8">
                <h2 className="font-serif text-2xl font-semibold text-white">Where is your school today?</h2>
                <p className="mt-2 text-[0.95rem] text-navy-100/80">Choose the situation closest to yours.</p>
                <ul className="mt-5 divide-y divide-white/10">
                  {situations.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="group flex items-center justify-between gap-4 rounded-lg py-3.5 text-[0.98rem] font-medium text-white/95 hover:text-white"
                      >
                        {s.text}
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/8 text-saffron-200 transition-colors group-hover:bg-saffron-500 group-hover:text-navy-950">
                          <Icon name="arrow" className="size-4" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/contact?service=not-sure"
                className="flex items-center justify-between rounded-b-[1.4rem] px-6 py-4 text-sm font-semibold text-saffron-200 hover:text-white sm:px-8"
              >
                Not sure? Tell us about your school <Icon name="arrow" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning strip */}
      <section aria-label="How we work" className="border-y border-line bg-white">
        <ul className="container-page grid gap-6 py-7 text-[0.95rem] sm:grid-cols-3 sm:gap-8">
          {[
            ["shield", "An independent consultancy, not part of CBSE"],
            ["compass", "Guidance and preparation, never guarantees"],
            ["book", "Referenced to current official CBSE sources"],
          ].map(([icon, text]) => (
            <li key={text} className="flex items-center gap-3 font-semibold text-navy-900">
              <Icon name={icon as IconKey} className="size-5 shrink-0 text-saffron-600" />
              {text}
            </li>
          ))}
        </ul>
      </section>

      {/* Who we support */}
      <section className="container-page py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <SectionHeading
            eyebrow="Who we support"
            title="Guidance for the people responsible for a school's CBSE journey"
            intro={
              <p>
                CBSE processes involve detailed requirements for land, buildings, facilities, staff and records. We work
                with school leadership to make those requirements understandable and to prepare for them in an organised
                way.
              </p>
            }
          />
          <ul className="grid gap-5 sm:grid-cols-2">
            {audiences.map((a) => (
              <li key={a.title} className="rounded-[var(--radius-card)] border border-line p-6">
                <Icon name={a.icon} className="size-6 text-saffron-600" />
                <h3 className="mt-4 text-lg font-bold">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="bg-navy-50 py-20 sm:py-24" aria-labelledby="services-heading">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              id="services-heading"
              eyebrow="Services"
              title="Six areas of support for schools"
              intro="Each service page explains who it is for, what we can help with and what to have ready for a first conversation."
            />
            <TextLink href="/services">View all services</TextLink>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.slug}>
                <ServiceCard service={s} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why work with us */}
      <section className="container-page py-20 sm:py-24">
        <SectionHeading
          eyebrow="Our approach"
          title="Practical, careful support built around your school"
          intro="Our work centres on helping your team understand what is required and prepare for it properly."
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((p) => (
            <li key={p.title} className="bg-white p-7">
              <span className="flex size-11 items-center justify-center rounded-full bg-saffron-50 text-saffron-700">
                <Icon name={p.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* How engagement works */}
      <section className="bg-navy-900 py-20 text-white sm:py-24" aria-labelledby="steps-heading">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-saffron-200 uppercase">
              <span className="h-0.5 w-7 rounded-full bg-saffron-500" /> How it works
            </p>
            <h2 id="steps-heading" className="mt-4 font-serif text-3xl leading-tight font-semibold text-white sm:text-[2.6rem]">
              Getting started is simple
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-navy-100/85">
              An illustrative outline of how an engagement usually begins. The scope and pace of any work depend on your
              school&apos;s situation and current CBSE requirements.
            </p>
          </div>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-saffron-500/60 font-serif text-lg font-semibold text-saffron-200">
                    {i + 1}
                  </span>
                  {i < steps.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-white/15 md:block" />}
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-navy-100/80">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="container-page py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Questions" title="Common questions" intro="Straight answers to the questions schools ask most often." />
            <div className="mt-8">
              <TextLink href="/resources#faq">See all questions and official resources</TextLink>
            </div>
          </div>
          <FaqList faqs={generalFaqs.slice(0, 4)} />
        </div>
      </section>

      {/* Final CTA with form */}
      <section className="bg-navy-50 py-20 sm:py-24" aria-labelledby="enquire-heading">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <SectionHeading
              id="enquire-heading"
              eyebrow="Request a consultation"
              title="Tell us about your school"
              intro="Share a few details and we will contact you to understand your requirement. You can also call or message us on WhatsApp."
            />
            <div className="mt-8">
              <ContactActions tone="light" hideConsultation />
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-line bg-white p-6 shadow-card sm:p-9">
            <EnquiryPanel sourcePage="/" />
          </div>
        </div>
      </section>
    </>
  );
}
