/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR BUSINESS DETAILS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every client-specific fact used on the website lives here. Anything marked
 *  TODO(client) has NOT been verified by Swastik Consultancy and must be
 *  confirmed before launch (see LAUNCH_CHECKLIST.md).
 *
 *  Rules (from the PRD):
 *  - Never add statistics, school names, testimonials, years of experience,
 *    awards or credentials unless the client has supplied evidence and approval.
 *  - Leave optional fields as `null` to hide them from the website entirely.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Swastik Consultancy",
  shortDescription:
    "An independent consultancy offering guidance and preparation support to schools on CBSE affiliation, extension, upgradation, management changes and inspection readiness.",

  /**
   * Public site URL used for canonical links, sitemap and Open Graph.
   * Set NEXT_PUBLIC_SITE_URL in the deployment environment.
   * TODO(client): confirm the domain. "swastikconsultancy.in" was suggested but
   * ownership is unverified, so it is NOT used as a default.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  contact: {
    /**
     * TODO(client): VERIFY BEFORE LAUNCH. Supplied in the draft brief as the
     * phone / WhatsApp number but marked provisional in the PRD (section 5.3).
     * Digits only, without country code.
     */
    phone: "9935031236",
    countryCode: "91",
    /** Flip to true once the client confirms the number above. */
    phoneVerified: false,
    /** Set to false if the number does not use WhatsApp. */
    whatsappEnabled: true,

    /** TODO(client): business email. Hidden while null. */
    email: null as string | null,

    /** TODO(client): office address lines. Hidden while null. */
    address: null as null | {
      lines: string[];
      locality: string;
      region: string;
      postalCode: string;
      country: string;
    },

    /** TODO(client): office / call hours. Hidden while null. */
    hours: null as string | null,
  },

  /** TODO(client): social profile URLs. Only populated entries are shown. */
  social: [] as { label: string; href: string }[],

  /**
   * Organisation structured data (JSON-LD) is only emitted when the client has
   * verified the name, telephone and address. PRD section 6.3.
   */
  structuredDataApproved: false,

  /**
   * The Privacy Policy is drafted for review. Until approved by the client,
   * a "draft pending review" notice is shown on the policy page.
   */
  privacyPolicyApproved: false,
  privacyPolicyLastUpdated: "19 December 2026",
} as const;

export type Site = typeof site;
