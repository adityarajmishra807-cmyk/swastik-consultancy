import { Icon } from "@/components/icons";
import { CtaBand, Disclaimer, FaqList, PageHero } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { generalFaqs, officialLinks } from "@/content/general";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resources, FAQs & Official CBSE Sources",
  description:
    "Answers to common questions about CBSE affiliation guidance and links to official CBSE sources, including the SARAS affiliation portal, circulars and Affiliation Bye-Laws.",
  path: "/resources",
});

/*
 * PRD 4.4: no fabricated "latest updates", circulars or dates. Articles will be
 * added here once launch-ready content and a responsible content owner exist.
 * TODO(client): supply articles + content owner, then add /resources/[slug].
 */

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Resources" }]}
        eyebrow="Resources"
        title="Questions, answers and official CBSE sources"
        lead="Start with the official sources for current rules, and use the answers below to understand how we can help."
      />

      <section id="official-sources" className="container-page scroll-mt-24 py-16 sm:py-20" aria-labelledby="sources-heading">
        <SectionHeading
          id="sources-heading"
          eyebrow="Official sources"
          title="Always check the current official CBSE sources"
          intro="CBSE rules, application windows and procedures are published and updated by CBSE. These links open CBSE-operated websites."
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {officialLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full gap-5 rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-card transition-[border-color,box-shadow] hover:border-navy-700/30 hover:shadow-lift"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                  <Icon name="external" className="size-5" />
                </span>
                <span>
                  <span className="block text-lg font-bold text-navy-900 group-hover:underline">
                    {l.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                  <span className="mt-1 block leading-relaxed text-ink-muted">{l.description}</span>
                  <span className="mt-2 block text-sm break-all text-navy-700/70">{l.href.replace(/^https:\/\//, "")}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="faq" className="scroll-mt-24 bg-navy-50 py-16 sm:py-20" aria-labelledby="faq-heading">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Frequently asked questions"
            intro="General answers only. Each service page also has questions specific to that service."
          />
          <FaqList faqs={generalFaqs} />
        </div>
      </section>

      <section className="container-page py-16 sm:py-20" aria-labelledby="articles-heading">
        <div className="rounded-[1.5rem] border border-dashed border-navy-700/25 bg-white p-8 sm:p-12">
          <p className="inline-flex items-center gap-2 rounded-full bg-saffron-50 px-3 py-1 text-xs font-bold tracking-wider text-saffron-700 uppercase">
            Forthcoming
          </p>
          <h2 id="articles-heading" className="mt-4 font-serif text-2xl font-semibold sm:text-3xl">
            Guides and articles
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-muted">
            We are preparing practical guides on CBSE affiliation topics for school leaders. They will be published here
            once reviewed. In the meantime, please refer to the official sources above, or contact us with your question.
          </p>
        </div>
        <div className="mt-10">
          <Disclaimer />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
