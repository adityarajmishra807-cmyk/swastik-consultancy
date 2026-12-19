import { notFound } from "next/navigation";
import { EnquiryPanel } from "@/components/enquiry-panel";
import { Icon } from "@/components/icons";
import { ContactActions, Disclaimer, FaqList, PageHero, ServiceCard } from "@/components/sections";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { getService, services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map((r) => getService(r)!).filter(Boolean);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: service.shortTitle }]}
        eyebrow={service.title}
        title={service.headline}
        lead={service.lead}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#enquire" size="lg" iconAfter="arrow">
            Enquire about this service
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary" size="lg">
            All services
          </ButtonLink>
        </div>
      </PageHero>

      <div className="container-page grid gap-14 py-16 sm:py-20 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div className="min-w-0 space-y-20">
          {/* Who it's for */}
          <section aria-labelledby="for-heading">
            <SectionHeading id="for-heading" eyebrow="Who it is for" title="Who this service may be relevant for" />
            <ul className="mt-8 grid gap-4">
              {service.relevantFor.map((r) => (
                <li key={r} className="flex gap-4 rounded-xl border border-line bg-white p-5 leading-relaxed">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-navy-700 text-white">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </section>

          {/* What we help with */}
          <section aria-labelledby="help-heading">
            <SectionHeading
              id="help-heading"
              eyebrow="How we can help"
              title="What we can help your school prepare or understand"
            />
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {service.helpWith.map((h) => (
                <li key={h.title} className="rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-card">
                  <span aria-hidden="true" className="block h-0.5 w-8 rounded-full bg-saffron-500" />
                  <h3 className="mt-4 text-lg font-bold">{h.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{h.body}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Process */}
          <section aria-labelledby="process-heading">
            <SectionHeading
              id="process-heading"
              eyebrow="Indicative process"
              title="How the work typically unfolds"
              intro={
                <p>
                  This outline is indicative only. The actual steps, documents and timelines are governed by current CBSE
                  requirements and may differ for your school.
                </p>
              }
            />
            <ol className="mt-10 border-l-2 border-navy-100">
              {service.process.map((p, i) => (
                <li key={p.title} className="relative pb-9 pl-10 last:pb-0">
                  <span className="absolute top-0 -left-[1.1rem] flex size-8 items-center justify-center rounded-full border-2 border-white bg-navy-700 text-sm font-bold text-white ring-1 ring-navy-100">
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-bold">{p.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-muted">{p.body}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Information to have ready */}
          <section aria-labelledby="prepare-heading" className="rounded-[1.5rem] bg-navy-50 p-7 sm:p-10">
            <SectionHeading
              id="prepare-heading"
              eyebrow="Before we talk"
              title="Information that helps a first conversation"
              intro={
                <p>
                  You do not need all of this to get in touch. It simply helps us understand your situation. This is not
                  an official or complete list of CBSE requirements.
                </p>
              }
            />
            <ul className="mt-8 grid gap-3">
              {service.prepare.map((p) => (
                <li key={p} className="flex gap-3 leading-relaxed">
                  <Icon name="doc" className="mt-0.5 size-5 shrink-0 text-saffron-600" />
                  {p}
                </li>
              ))}
            </ul>
          </section>

          {/* FAQs */}
          <section aria-labelledby="faq-heading">
            <SectionHeading id="faq-heading" eyebrow="Questions" title={`Questions about ${service.shortTitle.toLowerCase()}`} />
            <div className="mt-8">
              <FaqList faqs={service.faqs} />
            </div>
          </section>

          <Disclaimer />
        </div>

        {/* Sticky side panel */}
        <aside className="hidden lg:block" aria-label="Contact options">
          <div className="sticky top-28 rounded-[1.5rem] border border-line bg-white p-7 shadow-card">
            <span className="flex size-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
              <Icon name={service.icon} className="size-6" />
            </span>
            <h2 className="mt-5 font-serif text-xl leading-snug font-semibold">Discuss {service.shortTitle.toLowerCase()} for your school</h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">Send an enquiry or speak to us directly.</p>
            <div className="mt-6 grid gap-2.5 [&_a]:w-full">
              <ButtonLink href="#enquire" iconAfter="arrow">
                Send an enquiry
              </ButtonLink>
            </div>
            <div className="mt-2.5 [&>div]:grid [&>div]:gap-2.5 [&_a]:h-11 [&_a]:w-full [&_a]:px-5 [&_a]:text-sm">
              <ContactActions tone="light" serviceName={service.title} hideConsultation />
            </div>
          </div>
        </aside>
      </div>

      {/* Enquiry */}
      <section id="enquire" className="scroll-mt-24 bg-navy-50 py-16 sm:py-20" aria-labelledby="enquire-heading">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading
              id="enquire-heading"
              eyebrow="Enquire"
              title={`Enquire about ${service.shortTitle.toLowerCase()}`}
              intro="The service is preselected for you. Share a few details and we will contact you to understand your requirement."
            />
            <div className="mt-8">
              <ContactActions tone="light" serviceName={service.title} hideConsultation />
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-line bg-white p-6 shadow-card sm:p-9">
            <EnquiryPanel service={service.slug} serviceName={service.title} sourcePage={`/services/${service.slug}`} />
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="container-page py-16 sm:py-20" aria-labelledby="related-heading">
        <SectionHeading id="related-heading" eyebrow="Related services" title="Schools in this situation also look at" />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug}>
              <ServiceCard service={r} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
