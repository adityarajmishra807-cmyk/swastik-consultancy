import { isDeliveryConfigured } from "@/lib/delivery";
import { formatPhone, telHref, whatsappEnabled, whatsappHref } from "@/lib/contact-links";
import { EnquiryForm } from "./enquiry-form";
import { EnquiryFormFromUrl } from "./enquiry-form-from-url";
import { Suspense } from "react";

/** Server wrapper: resolves delivery status and contact links for the client form. */
export function EnquiryPanel({
  service,
  serviceName,
  sourcePage,
  readServiceFromUrl = false,
}: {
  service?: string;
  serviceName?: string;
  sourcePage: string;
  readServiceFromUrl?: boolean;
}) {
  const props = {
    defaultService: service,
    sourcePage,
    deliveryConfigured: isDeliveryConfigured(),
    telHref: telHref(),
    phoneLabel: formatPhone(),
    whatsappHref: whatsappEnabled ? whatsappHref(serviceName) : null,
  };
  if (readServiceFromUrl) {
    return (
      <Suspense fallback={<EnquiryForm {...props} />}>
        <EnquiryFormFromUrl {...props} />
      </Suspense>
    );
  }
  return <EnquiryForm {...props} />;
}
