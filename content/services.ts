import type { ServiceValue } from "@/lib/enquiry";

/**
 * Service content. Copy is written as general guidance only, per PRD 8.2/8.3:
 * no guarantees, no timelines, no fees, no mandatory checklists. Process steps
 * are labelled "indicative" on the page. Client must review before launch.
 */

export type Faq = { q: string; a: string };

export type IconName =
  | "affiliation"
  | "extension"
  | "upgrade"
  | "trust"
  | "inspection"
  | "transition";

export type Service = {
  slug: Exclude<ServiceValue, "not-sure">;
  icon: IconName;
  title: string;
  /** Short name used in menus and forms */
  shortTitle: string;
  /** One-line card summary */
  cardSummary: string;
  metaTitle: string;
  metaDescription: string;
  /** Page H1 */
  headline: string;
  lead: string;
  relevantFor: string[];
  helpWith: { title: string; body: string }[];
  process: { title: string; body: string }[];
  prepare: string[];
  faqs: Faq[];
  related: Service["slug"][];
};

export const services: Service[] = [
  {
    slug: "new-affiliation",
    icon: "affiliation",
    title: "New CBSE Affiliation",
    shortTitle: "New Affiliation",
    cardSummary:
      "Guidance for schools planning to seek CBSE affiliation for the first time, from early readiness review to application preparation.",
    metaTitle: "New CBSE Affiliation Guidance for Schools",
    metaDescription:
      "Independent guidance for schools preparing to apply for new CBSE affiliation: readiness review, documentation planning and preparation support.",
    headline: "Guidance for schools seeking new CBSE affiliation",
    lead: "Applying for CBSE affiliation for the first time involves land, building, infrastructure, staffing and documentation requirements set out in the CBSE Affiliation Bye-Laws. We help your management team understand what applies to your school and prepare in an organised way.",
    relevantFor: [
      "Promoters and trusts planning a new school intended to follow the CBSE curriculum.",
      "Existing schools that are not yet affiliated with any board and are considering CBSE.",
      "School management teams who want an independent review of readiness before applying.",
    ],
    helpWith: [
      {
        title: "Understanding the requirements",
        body: "A plain-language walkthrough of the affiliation requirements that are likely to apply to your school, with references to the current official CBSE sources.",
      },
      {
        title: "Readiness review",
        body: "A structured look at land, building, infrastructure, staff and records against those requirements, so gaps can be identified early.",
      },
      {
        title: "Documentation planning",
        body: "Help organising the certificates, approvals and records your school will need, and understanding which authority typically issues each one.",
      },
      {
        title: "Application preparation support",
        body: "Guidance while your school prepares and reviews its application on the official CBSE SARAS portal. The application itself is submitted by the school.",
      },
      {
        title: "Inspection preparation",
        body: "Practical preparation for the inspection stage, covering facilities, staff records and documentation on site.",
      },
    ],
    process: [
      {
        title: "Initial discussion",
        body: "You share your school's location, current status and plans. We discuss where you are and what you are trying to achieve.",
      },
      {
        title: "Requirement and readiness review",
        body: "We go through the relevant requirements with your team and note what appears to be in place and what may need attention.",
      },
      {
        title: "Preparation and documentation",
        body: "Your team works through the identified items, with our guidance on organisation, records and presentation.",
      },
      {
        title: "Application and inspection readiness",
        body: "We support your team as it prepares the application on the SARAS portal and gets ready for inspection.",
      },
    ],
    prepare: [
      "School name, location and the management body (trust, society or company) that runs or will run it.",
      "Current status of land and building, and the documents you already hold for them.",
      "The classes you run or plan to run, and approximate student strength.",
      "Your current staffing position and any approvals already obtained from state authorities.",
      "Your intended timeline, so we can discuss what is realistic under the current official schedule.",
    ],
    faqs: [
      {
        q: "Can you guarantee that our school will receive CBSE affiliation?",
        a: "No. Affiliation decisions are made by CBSE alone, based on its current rules and its assessment of each application. Our role is to help your school understand the requirements and prepare thoroughly.",
      },
      {
        q: "Does our school have to apply through a consultant?",
        a: "No. CBSE accepts applications directly from schools through its official SARAS portal and does not require a consultant. Some schools choose independent guidance to understand the requirements and organise their preparation; that is the support we offer.",
      },
      {
        q: "How long does the new affiliation process take?",
        a: "Application windows and processing timelines are set by CBSE and can change from year to year. We will discuss the current official schedule with you rather than quote a fixed timeline.",
      },
    ],
    related: ["inspection-preparation", "board-transition", "extension"],
  },
  {
    slug: "extension",
    icon: "extension",
    title: "CBSE Extension of Affiliation",
    shortTitle: "Extension",
    cardSummary:
      "Support for affiliated schools preparing for extension of affiliation, with attention to records, compliance and timelines.",
    metaTitle: "CBSE Extension of Affiliation Support",
    metaDescription:
      "Guidance for CBSE-affiliated schools preparing for extension of affiliation: compliance review, documentation organisation and preparation support.",
    headline: "Preparation support for CBSE extension of affiliation",
    lead: "Affiliated schools need to apply for extension of affiliation within the periods set by CBSE and continue to meet the applicable requirements. We help your team review compliance, organise documents and prepare in good time.",
    relevantFor: [
      "CBSE-affiliated schools whose current affiliation period is approaching its end.",
      "Principals and administrators who want a structured review of compliance before applying.",
      "Schools that have made changes to facilities, staff or records since the last affiliation.",
    ],
    helpWith: [
      {
        title: "Compliance review",
        body: "A review of your current infrastructure, staffing and records against the requirements that apply to extension of affiliation.",
      },
      {
        title: "Document organisation",
        body: "Help gathering and organising updated certificates, staff records and other documents the school will need for its application.",
      },
      {
        title: "Gap identification",
        body: "Clear notes on items that may need attention, so your team can act on them before the application stage.",
      },
      {
        title: "Application readiness",
        body: "Guidance while your team prepares and checks its extension application on the official SARAS portal.",
      },
    ],
    process: [
      {
        title: "Share your current status",
        body: "Tell us your affiliation details, the current affiliation period and any changes since it was granted.",
      },
      {
        title: "Review",
        body: "We review the relevant requirements with your team and note any gaps or records that need updating.",
      },
      {
        title: "Preparation",
        body: "Your team addresses the identified items with our guidance on organisation and documentation.",
      },
      {
        title: "Application readiness",
        body: "We support final checks before your school submits its extension application through the official portal.",
      },
    ],
    prepare: [
      "Your school's affiliation number and current affiliation period.",
      "Any changes to land, building, facilities or management since affiliation was last granted.",
      "Your current staff list and their qualifications.",
      "Certificates you hold that may need renewal or updating, such as safety-related certificates.",
    ],
    faqs: [
      {
        q: "When should we start preparing for extension?",
        a: "Ideally well before the application window published by CBSE for your affiliation period. Starting early leaves time to renew certificates or address gaps. Please check current CBSE circulars for the exact dates.",
      },
      {
        q: "Can you tell us whether we are compliant?",
        a: "We can review your position against the requirements as we understand them and point out likely gaps. The final assessment of compliance is made by CBSE.",
      },
    ],
    related: ["inspection-preparation", "section-increase-upgradation", "society-trust-change"],
  },
  {
    slug: "section-increase-upgradation",
    icon: "upgrade",
    title: "Section Increase & Upgradation",
    shortTitle: "Section Increase & Upgradation",
    cardSummary:
      "Guidance for adding sections or upgrading from Secondary to Senior Secondary, including infrastructure, staffing and subject planning.",
    metaTitle: "CBSE Section Increase & Senior Secondary Upgradation Guidance",
    metaDescription:
      "Guidance for CBSE schools seeking additional sections or upgradation to Senior Secondary: requirement review, infrastructure and staff planning, and preparation support.",
    headline: "Guidance for additional sections and upgradation to Senior Secondary",
    lead: "Adding sections or upgrading from Secondary to Senior Secondary level brings additional requirements for classrooms, laboratories, staff and subject offerings. We help your school plan for these and prepare its application in an organised way.",
    relevantFor: [
      "Affiliated schools whose enrolment is growing and that need additional sections.",
      "Secondary schools planning to introduce Classes XI and XII.",
      "Schools adding new subjects or streams at Senior Secondary level.",
    ],
    helpWith: [
      {
        title: "Understanding what changes",
        body: "An explanation of the additional requirements that typically come with more sections or a higher level, with references to current official sources.",
      },
      {
        title: "Infrastructure planning",
        body: "Guidance on classroom, laboratory and library considerations linked to the sections, streams and subjects you plan to offer.",
      },
      {
        title: "Staff planning",
        body: "Help thinking through teaching staff needs and qualification records for the additional sections or subjects.",
      },
      {
        title: "Application and inspection preparation",
        body: "Support as your team prepares the application on the SARAS portal and gets ready for any inspection.",
      },
    ],
    process: [
      {
        title: "Discuss your plans",
        body: "You tell us how many sections, which classes and which streams or subjects you are planning for.",
      },
      {
        title: "Requirement review",
        body: "We review the relevant requirements against your current facilities and staffing.",
      },
      {
        title: "Planning and preparation",
        body: "Your team works through the identified needs with our guidance.",
      },
      {
        title: "Application readiness",
        body: "We support final preparation before your school applies through the official portal.",
      },
    ],
    prepare: [
      "Your affiliation number, current level and the number of sections in each class.",
      "The additional sections, classes, streams or subjects you plan to introduce.",
      "Details of available classrooms, laboratories and library space.",
      "Current staff strength and any planned recruitment.",
    ],
    faqs: [
      {
        q: "Is upgradation to Senior Secondary the same as a new affiliation?",
        a: "No. Upgradation is a separate category for schools already affiliated at Secondary level, with its own requirements. We can explain how it applies to your school.",
      },
      {
        q: "Do additional sections require approval?",
        a: "CBSE sets rules on the number of sections and the facilities and staff needed for them. Please refer to the current Affiliation Bye-Laws and circulars, and we can help you understand how they apply to your plans.",
      },
    ],
    related: ["extension", "inspection-preparation", "new-affiliation"],
  },
  {
    slug: "society-trust-change",
    icon: "trust",
    title: "Society / Trust Change",
    shortTitle: "Society or Trust Change",
    cardSummary:
      "Guidance for schools considering a change in the society, trust or company that manages them, and the related CBSE process.",
    metaTitle: "CBSE School Society / Trust Change Guidance",
    metaDescription:
      "Guidance for CBSE schools considering a change of managing society, trust or company: understanding the process, documentation planning and preparation support.",
    headline: "Guidance for changes in a school's managing society or trust",
    lead: "When the management of an affiliated school moves from one society, trust or company to another, CBSE has a defined process that must be followed. We help management representatives understand that process and prepare the information it is likely to require.",
    relevantFor: [
      "Trusts, societies or companies planning to transfer the management of a school.",
      "Management representatives who need to understand the CBSE process before deciding.",
      "Schools that have restructured their management body and need to update CBSE records.",
    ],
    helpWith: [
      {
        title: "Understanding the process",
        body: "A clear explanation of how CBSE treats a change of managing body, based on current official rules and circulars.",
      },
      {
        title: "Information and documents",
        body: "Help identifying and organising the records, resolutions and approvals that are likely to be relevant to your situation.",
      },
      {
        title: "Coordination with your advisers",
        body: "Organised preparation that your legal and financial advisers can work from. We do not provide legal opinions.",
      },
      {
        title: "Application preparation support",
        body: "Guidance while your team prepares its submission on the official SARAS portal.",
      },
    ],
    process: [
      {
        title: "Understand the situation",
        body: "You share the current and proposed management structure and the reason for the change.",
      },
      {
        title: "Process overview",
        body: "We explain the relevant CBSE process and the information it is likely to require.",
      },
      {
        title: "Preparation",
        body: "Your team, with its legal and financial advisers, prepares the required records with our guidance.",
      },
      {
        title: "Submission readiness",
        body: "We support final checks before your school applies through the official portal.",
      },
    ],
    prepare: [
      "Details of the current managing society, trust or company and the proposed one.",
      "The school's affiliation number and current affiliation status.",
      "Registration documents of both bodies, and any resolutions already passed.",
      "Contact details for the legal or financial advisers handling the transfer, if appointed.",
    ],
    faqs: [
      {
        q: "Can you advise on the legal aspects of the transfer?",
        a: "No. We provide guidance on the CBSE process and preparation. Legal questions about the transfer should be handled by a qualified legal professional.",
      },
      {
        q: "Will the school's affiliation continue after the change?",
        a: "That depends on CBSE's rules and its decision on the application. We can help you understand the process; we cannot predict or guarantee an outcome.",
      },
    ],
    related: ["extension", "new-affiliation", "inspection-preparation"],
  },
  {
    slug: "inspection-preparation",
    icon: "inspection",
    title: "Inspection Preparation",
    shortTitle: "Inspection Preparation",
    cardSummary:
      "Structured preparation across library, laboratories, staff records, building and other standards ahead of a CBSE inspection.",
    metaTitle: "CBSE Inspection Preparation for Schools",
    metaDescription:
      "Structured CBSE inspection preparation for schools: library, laboratories, staff records, building and other standards reviewed ahead of inspection.",
    headline: "Structured preparation ahead of a CBSE inspection",
    lead: "Inspections assess whether a school's facilities, staff and records meet the applicable CBSE standards. We help your team prepare in a structured way across the library, laboratories, staff, building and other areas, so nothing important is left to the last minute.",
    relevantFor: [
      "Schools expecting an inspection as part of a new affiliation, upgradation or other application.",
      "Administrators and compliance coordinators responsible for documents and facilities.",
      "Principals who want an independent walkthrough of readiness before the inspection date.",
    ],
    helpWith: [
      {
        title: "Library",
        body: "Review of library space, reading area, collection records and how they are presented.",
      },
      {
        title: "Laboratories",
        body: "Review of laboratory provision for the classes and subjects offered, including equipment and safety arrangements.",
      },
      {
        title: "Staff and records",
        body: "Organisation of staff lists, qualification documents, appointment records and other files likely to be examined.",
      },
      {
        title: "Building and facilities",
        body: "A walkthrough of classrooms, safety provisions, accessibility, sanitation and other facilities against applicable standards.",
      },
      {
        title: "Document file",
        body: "Help assembling a clear, well-organised set of certificates and records for inspection day.",
      },
    ],
    process: [
      {
        title: "Share the context",
        body: "Tell us which application the inspection relates to and any dates already communicated to you.",
      },
      {
        title: "Readiness walkthrough",
        body: "We review facilities, staff records and documents with your team, area by area.",
      },
      {
        title: "Action list",
        body: "You receive clear notes on items that may need attention before the inspection.",
      },
      {
        title: "Final readiness check",
        body: "We support a final review so your team goes into the inspection organised and prepared.",
      },
    ],
    prepare: [
      "The type of application the inspection relates to.",
      "Any inspection dates or communications received from CBSE.",
      "An overview of your library, laboratories and other facilities.",
      "Your staff list and the location of staff records and certificates.",
    ],
    faqs: [
      {
        q: "Will preparation ensure a positive inspection report?",
        a: "No. Inspection findings and decisions rest with CBSE and its inspection committee. Preparation helps your school present its facilities and records clearly and address gaps in advance.",
      },
      {
        q: "Which areas do you cover?",
        a: "Typically the library, laboratories, staff and records, building and facilities, and other standards that apply to your school's application. The exact scope depends on your situation.",
      },
    ],
    related: ["new-affiliation", "section-increase-upgradation", "extension"],
  },
  {
    slug: "board-transition",
    icon: "transition",
    title: "Board Transition: UP Board to CBSE",
    shortTitle: "Board Transition",
    cardSummary:
      "Guidance for schools currently affiliated with UP Board that are considering a move to CBSE affiliation.",
    metaTitle: "UP Board to CBSE Transition Guidance for Schools",
    metaDescription:
      "Guidance for schools moving from UP Board to CBSE: understanding the switch-over requirements, readiness review and preparation support.",
    headline: "Guidance for schools moving from UP Board to CBSE",
    lead: "Schools affiliated with UP Board that wish to move to CBSE must meet CBSE's requirements for schools switching over from another board. We help your team understand those requirements, review readiness and plan the transition carefully.",
    relevantFor: [
      "Schools currently affiliated with UP Board that are evaluating a move to CBSE.",
      "Management teams who want to understand the implications before committing.",
      "Principals planning the academic and administrative side of a transition.",
    ],
    helpWith: [
      {
        title: "Understanding the switch-over",
        body: "An explanation of how CBSE treats schools moving from another board, with references to the current official rules.",
      },
      {
        title: "Readiness review",
        body: "A review of land, building, infrastructure, staff and records against the CBSE requirements likely to apply.",
      },
      {
        title: "Transition planning",
        body: "Help thinking through staffing, facilities and documentation changes needed for the move.",
      },
      {
        title: "Application and inspection preparation",
        body: "Guidance as your school prepares its application on the SARAS portal and gets ready for inspection.",
      },
    ],
    process: [
      {
        title: "Initial discussion",
        body: "You share your school's current UP Board status, classes and plans for the transition.",
      },
      {
        title: "Readiness review",
        body: "We review the relevant CBSE requirements against your current position.",
      },
      {
        title: "Transition preparation",
        body: "Your team works through the identified items with our guidance.",
      },
      {
        title: "Application readiness",
        body: "We support final preparation before your school applies through the official portal.",
      },
    ],
    prepare: [
      "Your current UP Board recognition details and the classes you run.",
      "Land and building documents currently held by the school.",
      "Your staff list, qualifications and current student strength.",
      "Your preferred timeline for the transition.",
    ],
    faqs: [
      {
        q: "Do we need to stop following UP Board before applying to CBSE?",
        a: "The sequence and conditions for switching boards are set by the relevant authorities and can change. We will help you understand the current official position for your school; please also refer to the latest CBSE circulars.",
      },
      {
        q: "Do you help schools from other state boards?",
        a: "Our current focus is UP Board to CBSE transitions. If your school is with another board, please send an enquiry and we will tell you honestly whether we can help.",
      },
    ],
    related: ["new-affiliation", "inspection-preparation", "section-increase-upgradation"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
