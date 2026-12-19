import type { Metadata } from "next";
import { site } from "./site";

/** Per-page metadata with canonical URL and Open Graph. */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title: `${title} | ${site.name}`,
      description,
      url: path,
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Search engines are blocked until a real production URL is configured. */
export const isProductionUrl = !!process.env.NEXT_PUBLIC_SITE_URL && !/localhost|127\.0\.0\.1/.test(site.url);
