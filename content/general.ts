import type { Faq } from "./services";

/** General FAQs (home preview uses the first four). Client to review wording. */
export const generalFaqs: Faq[] = [
  {
    q: "Is Swastik Consultancy part of CBSE or a government body?",
    a: "No. Swastik Consultancy is an independent consultancy. We are not CBSE, a CBSE office or a government body, and we do not make or influence affiliation decisions.",
  },
  {
    q: "Do schools need a consultant to apply to CBSE?",
    a: "No. Schools apply directly to CBSE through its official SARAS portal, and CBSE does not require a consultant. Some schools choose independent guidance to understand the requirements and prepare in an organised way. That is the support we provide.",
  },
  {
    q: "Can you guarantee approval?",
    a: "No one outside CBSE can guarantee an affiliation, extension, upgradation or any other approval. We help your school understand the requirements and prepare thoroughly; decisions rest with CBSE.",
  },
  {
    q: "Which services do you offer?",
    a: "Guidance on new CBSE affiliation, extension of affiliation, section increase and upgradation to Senior Secondary, society or trust change, inspection preparation, and transition from UP Board to CBSE.",
  },
  {
    q: "How do we start?",
    a: "Send an enquiry with your school's name, location, current board or status and the service you need, or call or message us on WhatsApp. We will contact you to understand your situation and discuss possible next steps.",
  },
  {
    q: "Do you charge for the first conversation?",
    a: "Please ask us when you get in touch. Fees depend on the scope of support your school needs and are discussed before any work begins.",
  },
  {
    q: "Where can we read the official requirements?",
    a: "The CBSE Affiliation Bye-Laws, circulars and the SARAS portal are the authoritative sources. Links are listed in the Official CBSE sources section of our Resources page. Requirements can change, so always check the latest official versions.",
  },
];

/** Official sources. Verified as CBSE-operated pages on 19 Dec 2026. */
export const officialLinks = [
  {
    title: "CBSE official website",
    href: "https://www.cbse.gov.in/",
    description: "The Central Board of Secondary Education's main website for notices, circulars and general information.",
  },
  {
    title: "SARAS affiliation portal",
    href: "https://saras.cbse.gov.in/SARAS",
    description: "CBSE's School Affiliation Re-engineered Automation System, where schools apply and track affiliation-related applications.",
  },
  {
    title: "Affiliation circulars",
    href: "https://saras.cbse.gov.in/SARAS/Home/Circulars",
    description: "Official affiliation circulars, including amendments to the Affiliation Bye-Laws and application timelines.",
  },
  {
    title: "Affiliation Bye-Laws (CBSE)",
    href: "https://www.cbse.gov.in/cbsenew/aff-bye-laws.html",
    description: "CBSE's published Affiliation Bye-Laws, which set out the requirements schools must meet.",
  },
] as const;
