import { site } from "@/lib/site";

/** Emitted only after the client verifies name, phone and address (PRD 6.3). */
export function OrgJsonLd() {
  if (!site.structuredDataApproved || !site.contact.phoneVerified || !site.contact.address) return null;
  const a = site.contact.address;
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    logo: `${site.url}/brand/swastik-consultancy-logo.png`,
    description: site.shortDescription,
    telephone: `+${site.contact.countryCode}${site.contact.phone}`,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: a.lines.join(", "),
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
