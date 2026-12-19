import { site } from "./site";

const { phone, countryCode } = site.contact;

/** +91 99350 31236 style display formatting for 10-digit Indian numbers. */
export function formatPhone(): string {
  if (/^\d{10}$/.test(phone)) {
    return `+${countryCode} ${phone.slice(0, 5)} ${phone.slice(5)}`;
  }
  return `+${countryCode} ${phone}`;
}

export function telHref(): string {
  return `tel:+${countryCode}${phone}`;
}

export function whatsappHref(serviceName?: string): string {
  const message = serviceName
    ? `Hello Swastik Consultancy, I would like to discuss guidance for our school regarding ${serviceName}. Could you please contact me?`
    : "Hello Swastik Consultancy, I would like to discuss guidance for our school. Could you please contact me?";
  return `https://wa.me/${countryCode}${phone}?text=${encodeURIComponent(message)}`;
}

export function mailtoHref(): string | null {
  return site.contact.email ? `mailto:${site.contact.email}` : null;
}

export const whatsappEnabled = site.contact.whatsappEnabled;
