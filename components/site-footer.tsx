import Link from "next/link";
import { services } from "@/content/services";
import { formatPhone, mailtoHref, telHref, whatsappEnabled, whatsappHref } from "@/lib/contact-links";
import { site } from "@/lib/site";
import { FullLogo } from "./brand";
import { Icon } from "./icons";

export function SiteFooter() {
  const mail = mailtoHref();
  const { address, hours } = site.contact;
  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <div className="inline-block rounded-2xl bg-white p-4">
            <FullLogo className="w-32" sizes="128px" />
          </div>
          <p className="mt-6 max-w-sm leading-relaxed text-navy-100/85">{site.shortDescription}</p>
        </div>

        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className="text-xs font-bold tracking-[0.18em] text-saffron-200 uppercase">Services</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-navy-100/85 hover:text-white hover:underline">
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="lg:col-span-2">
          <h2 className="text-xs font-bold tracking-[0.18em] text-saffron-200 uppercase">Company</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {[
              ["/about", "About Us"],
              ["/services", "All Services"],
              ["/resources", "Resources"],
              ["/contact", "Contact"],
              ["/privacy-policy", "Privacy Policy"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-navy-100/85 hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-bold tracking-[0.18em] text-saffron-200 uppercase">Contact</h2>
          <ul className="mt-5 space-y-4 text-[0.95rem]">
            <li>
              <a href={telHref()} className="inline-flex items-center gap-3 text-white hover:underline">
                <Icon name="phone" className="size-5 text-saffron-500" />
                {formatPhone()}
              </a>
            </li>
            {whatsappEnabled && (
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-white hover:underline"
                >
                  <Icon name="chat" className="size-5 text-saffron-500" />
                  WhatsApp us<span className="sr-only"> (opens WhatsApp in a new tab)</span>
                </a>
              </li>
            )}
            {mail && (
              <li>
                <a href={mail} className="inline-flex items-center gap-3 text-white hover:underline">
                  <Icon name="mail" className="size-5 text-saffron-500" />
                  {site.contact.email}
                </a>
              </li>
            )}
            {address && (
              <li className="flex gap-3">
                <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-saffron-500" />
                <address className="not-italic">
                  {address.lines.join(", ")}, {address.locality}, {address.region} {address.postalCode}
                </address>
              </li>
            )}
            {hours && <li className="text-navy-100/75">{hours}</li>}
          </ul>
          {site.social.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-4 text-sm">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-7 text-sm leading-relaxed text-navy-100/70">
          <p>
            <strong className="font-semibold text-navy-100">Independent consultancy.</strong> Swastik Consultancy is not
            CBSE, a CBSE office, a government body or an authorised representative of CBSE. All affiliation-related
            decisions are made by CBSE and the competent authorities under their current rules. We provide guidance and
            preparation support only and do not guarantee any outcome.
          </p>
          <p className="mt-4">© Swastik Consultancy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
