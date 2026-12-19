import Link from "next/link";
import { FullLogo } from "@/components/brand";
import { Icon, type IconKey } from "@/components/icons";
import { CtaBand, PageHero } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "About Swastik Consultancy: an independent consultancy offering schools guidance and preparation support on CBSE affiliation-related processes, school development and compliance.",
  path: "/about",
});

/*
 * TODO(client): this page uses only the facts supplied in the PRD. Add the
 * organisation's background, founder / team (names, roles, approved photos),
 * experience and any verified associations once supplied and approved.
 */

const principles: { icon: IconKey; title: string; body: string }[] = [
  {
    icon: "compass",
    title: "Clarity first",
    body: "We explain requirements in plain language so school leaders can make informed decisions.",
  },
  {
    icon: "book",
    title: "Official sources as the reference",
    body: "Our guidance points back to the current CBSE Affiliation Bye-Laws, circulars and the SARAS portal.",
  },
  {
    icon: "doc",
    title: "Organised preparation",
    body: "We help schools approach documentation and facilities methodically, rather than at the last minute.",
  },
  {
    icon: "shield",
    title: "Honest expectations",
    body: "We are clear that decisions rest with CBSE and the competent authorities. We do not promise outcomes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About Us" }]}
        eyebrow="About Swastik Consultancy"
        title="An independent partner for schools navigating CBSE processes"
        lead="Swastik Consultancy provides guidance and support to schools working through CBSE affiliation-related processes, school development requirements and compliance preparation."
      />

      <section className="container-page grid gap-14 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-20">
        <div>
          <SectionHeading eyebrow="Who we are" title="Guidance that helps schools prepare with confidence" />
          <div className="prose-body mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            <p>
              For school owners, principals and management teams, CBSE processes can involve many detailed requirements
              covering land and buildings, facilities, staff, records and documentation. Swastik Consultancy helps schools
              understand those requirements and prepare for them in a structured, practical way.
            </p>
            <p>
              Our work spans new CBSE affiliation, extension of affiliation, section increase and upgradation, changes in a
              school&apos;s managing society or trust, inspection preparation and transition from UP Board to CBSE.
            </p>
            <p>
              We are an independent consultancy. We are not CBSE, a CBSE office, a government body or an authorised
              representative of CBSE, and we do not take decisions on any application. Schools apply directly to CBSE, and
              our role is to support their understanding and preparation.
            </p>
          </div>
        </div>
        <div className="flex justify-center rounded-[1.75rem] border border-line bg-white p-10 shadow-card sm:p-14">
          <FullLogo className="w-56 sm:w-64" sizes="256px" />
        </div>
      </section>

      <section className="bg-navy-50 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our approach"
            title="How we work with schools"
            intro="Every school's situation is different. These principles guide how we approach each one."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <li key={p.title} className="rounded-[var(--radius-card)] border border-line bg-white p-7">
                <span className="flex size-11 items-center justify-center rounded-full bg-saffron-50 text-saffron-700">
                  <Icon name={p.icon} className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="What we do" title="Areas of support" />
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-4 py-4 font-semibold text-navy-900">
                  <span className="flex items-center gap-4">
                    <Icon name={s.icon} className="size-5 text-saffron-600" />
                    {s.title}
                  </span>
                  <Icon name="arrow" className="size-4 text-navy-700 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading eyebrow="What we don't do" title="Being clear about our role" />
          <ul className="mt-8 space-y-4">
            {[
              "We do not guarantee CBSE affiliation, extension, upgradation or any other approval.",
              "We do not represent CBSE or any government authority, or claim any special access to them.",
              "We do not submit applications on a school's behalf as if we were the school.",
              "We do not provide legal opinions. Legal matters should be handled by qualified professionals.",
            ].map((t) => (
              <li key={t} className="flex gap-3 leading-relaxed">
                <Icon name="close" className="mt-1 size-4 shrink-0 text-saffron-700" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Talk to us about your school" />
    </>
  );
}
