import Link from "next/link";
import { Icon } from "@/components/icons";
import { CtaBand, Disclaimer, PageHero, ServiceCard } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services for Schools",
  description:
    "CBSE-related guidance for schools: new affiliation, extension, section increase and upgradation, society or trust change, inspection preparation and UP Board to CBSE transition.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="Services"
        title="Guidance across the main CBSE processes schools face"
        lead="Whether your school is applying for the first time, extending its affiliation, growing, changing management or preparing for inspection, each service below explains how we can help."
      />

      <section className="container-page py-16 sm:py-20" aria-label="All services">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug}>
              <ServiceCard service={s} index={i} />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-navy-50 py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <SectionHeading
            eyebrow="Not sure where to start?"
            title="Find the service closest to your situation"
            intro="If your situation involves more than one of these, or none fits exactly, send an enquiry and choose “Not sure”. We will help you work out what applies."
          />
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
            <table className="w-full text-left text-[0.95rem]">
              <caption className="sr-only">Situations and the related service</caption>
              <thead className="bg-navy-900 text-white">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-semibold">If your school…</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Start with</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {[
                  ["Is new, or is not yet affiliated to any board", "new-affiliation"],
                  ["Is CBSE-affiliated and its affiliation period is ending", "extension"],
                  ["Needs more sections, or wants to add Classes XI and XII", "section-increase-upgradation"],
                  ["Is changing the society, trust or company that manages it", "society-trust-change"],
                  ["Has an inspection coming up for any application", "inspection-preparation"],
                  ["Is affiliated to UP Board and wants to move to CBSE", "board-transition"],
                ].map(([text, slug]) => {
                  const s = services.find((x) => x.slug === slug)!;
                  return (
                    <tr key={slug}>
                      <td className="px-5 py-4 text-ink">{text}</td>
                      <td className="px-5 py-4">
                        <Link href={`/services/${slug}`} className="inline-flex items-center gap-1.5 font-semibold text-navy-700 hover:underline">
                          {s.shortTitle} <Icon name="arrow" className="size-4" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="container-page pt-16">
        <Disclaimer />
      </div>
      <CtaBand />
    </>
  );
}
