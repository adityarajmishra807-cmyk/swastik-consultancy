import { EnquiryPanel } from "@/components/enquiry-panel";
import { Icon } from "@/components/icons";
import { Breadcrumbs, RayMotif } from "@/components/sections";
import { formatPhone, mailtoHref, telHref, whatsappEnabled, whatsappHref } from "@/lib/contact-links";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us – Request a Consultation",
  description:
    "Request a consultation with Swastik Consultancy. Share your school's details for guidance on CBSE affiliation, extension, upgradation, trust change, inspection preparation or board transition.",
  path: "/contact",
});

export default function ContactPage() {
  const mail = mailtoHref();
  const { address, hours } = site.contact;

  return (
    <section className="relative overflow-hidden bg-navy-50">
      <RayMotif className="pointer-events-none absolute -top-6 -right-24 hidden w-[34rem] opacity-50 md:block" />
      <div className="container-page relative py-12 sm:py-16 lg:py-20">
        <Breadcrumbs items={[{ label: "Contact" }]} />
        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="animate-rise">
            <p className="eyebrow">Contact</p>
            <h1 className="mt-4 font-serif text-[2.3rem] leading-[1.1] font-semibold tracking-tight sm:text-5xl">
              Request a consultation
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Tell us about your school and what you are planning. We will contact you to understand your requirement and
              discuss possible next steps.
            </p>

            <h2 className="mt-10 text-xs font-bold tracking-[0.18em] text-navy-700 uppercase">Speak to us directly</h2>
            <ul className="mt-4 grid gap-3">
              <li>
                <a href={telHref()} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-navy-700/40">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-navy-700 text-white">
                    <Icon name="phone" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-ink-muted">Call</span>
                    <span className="block text-lg font-bold text-navy-900">{formatPhone()}</span>
                  </span>
                </a>
              </li>
              {whatsappEnabled && (
                <li>
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-navy-700/40"
                  >
                    <span className="flex size-11 items-center justify-center rounded-xl bg-navy-700 text-white">
                      <Icon name="chat" className="size-5" />
                    </span>
                    <span>
                      <span className="block text-sm text-ink-muted">WhatsApp</span>
                      <span className="block text-lg font-bold text-navy-900">
                        Send a message<span className="sr-only"> (opens in a new tab)</span>
                      </span>
                    </span>
                  </a>
                </li>
              )}
              {mail && (
                <li>
                  <a href={mail} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-navy-700/40">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-navy-700 text-white">
                      <Icon name="mail" className="size-5" />
                    </span>
                    <span>
                      <span className="block text-sm text-ink-muted">Email</span>
                      <span className="block text-lg font-bold break-all text-navy-900">{site.contact.email}</span>
                    </span>
                  </a>
                </li>
              )}
              {address && (
                <li className="flex items-start gap-4 rounded-2xl border border-line bg-white p-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy-700 text-white">
                    <Icon name="pin" className="size-5" />
                  </span>
                  <address className="not-italic">
                    <span className="block text-sm text-ink-muted">Office</span>
                    <span className="block font-semibold text-navy-900">
                      {address.lines.join(", ")}, {address.locality}, {address.region} {address.postalCode}
                    </span>
                  </address>
                </li>
              )}
            </ul>
            {hours && <p className="mt-4 text-sm text-ink-muted">{hours}</p>}

            <p className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-ink-muted">
              Swastik Consultancy is an independent consultancy and is not part of CBSE or any government body. We provide
              guidance and preparation support and do not guarantee any outcome.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-line bg-white p-6 shadow-lift sm:p-9">
            <h2 className="font-serif text-2xl font-semibold">Enquiry form</h2>
            <p className="mt-2 mb-7 text-ink-muted">It takes about two minutes. Fields marked * are required.</p>
            <EnquiryPanel sourcePage="/contact" readServiceFromUrl />
          </div>
        </div>
      </div>
    </section>
  );
}
