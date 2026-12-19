"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm, type EnquiryFormProps } from "./enquiry-form";

/** Preselects the service from `?service=` on the contact page. */
export function EnquiryFormFromUrl(props: EnquiryFormProps) {
  const params = useSearchParams();
  const service = params.get("service") ?? props.defaultService ?? "";
  return <EnquiryForm {...props} defaultService={service} />;
}
