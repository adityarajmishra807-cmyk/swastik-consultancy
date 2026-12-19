import Script from "next/script";

/**
 * Optional analytics (PRD FR-09). Nothing loads unless an ID is configured.
 *  - NEXT_PUBLIC_GA_MEASUREMENT_ID   Google Analytics 4 (e.g. G-XXXXXXX)
 *  - NEXT_PUBLIC_PLAUSIBLE_DOMAIN    Plausible Analytics (cookie-free)
 * If either is enabled, update the Privacy Policy section on analytics.
 */
export function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  return (
    <>
      {plausible && (
        <Script defer data-domain={plausible} src="https://plausible.io/js/script.js" strategy="afterInteractive" />
      )}
      {ga && /^G-[A-Z0-9]+$/.test(ga) && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
    </>
  );
}
