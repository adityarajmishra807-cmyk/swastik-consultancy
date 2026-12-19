import type { MetadataRoute } from "next";
import { isProductionUrl } from "@/lib/seo";
import { site } from "@/lib/site";

/** Indexing is disabled until NEXT_PUBLIC_SITE_URL points at the real domain. */
export default function robots(): MetadataRoute.Robots {
  if (!isProductionUrl) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
