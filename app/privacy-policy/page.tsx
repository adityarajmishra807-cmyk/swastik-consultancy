import Link from "next/link";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/sections";
import { formatPhone, telHref } from "@/lib/contact-links";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Swastik Consultancy collects, uses and protects the information you share through this website.",
  path: "/privacy-policy",
});

/*
 * TODO(client): this policy is a DRAFT written for review. It must be reviewed
 * (ideally by a legal adviser) and approved before live lead capture. When
 * approved, set `privacyPolicyApproved: true` in lib/site.ts. Update the
 * analytics section if analytics is enabled, and the retention period once decided.
 */

export default function PrivacyPolicyPage() {
  const email = site.contact.email;
  return (
    <>
      <PageHero
        crumbs={[{ label: "Privacy Policy" }]}
        eyebrow="Legal"
        title="Privacy Policy"
        lead="How Swastik Consultancy collects, uses and protects the information you share with us through this website."
      />
      <div className="container-page py-14 sm:py-16">
        <div className="mx-auto max-w-3xl">
          {!site.privacyPolicyApproved && (
            <div role="note" className="mb-10 flex gap-3 rounded-xl border border-saffron-200 bg-saffron-50 p-4 text-sm leading-relaxed">
              <Icon name="info" className="mt-0.5 size-5 shrink-0 text-saffron-700" />
              <p>
                <strong className="font-semibold">Draft pending review.</strong> This policy is awaiting final review and
                approval by Swastik Consultancy.
              </p>
            </div>
          )}

          <p className="text-sm text-ink-muted">Last updated: {site.privacyPolicyLastUpdated}</p>

          <div className="legal">
            <h2>1. Who we are</h2>
            <p>
              This website is operated by Swastik Consultancy (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), an
              independent consultancy providing guidance to schools on CBSE-related processes. For any question about this
              policy or your information, contact us using the details in section 9.
            </p>

            <h2>2. Information we collect</h2>
            <p>When you submit the enquiry form, we collect the information you choose to provide:</p>
            <ul>
              <li>your name and mobile number;</li>
              <li>your email address, if you provide it;</li>
              <li>the name of your school and its city or district and state;</li>
              <li>the school&apos;s current board or status and the service you are interested in;</li>
              <li>any message you write; and</li>
              <li>your confirmation that you agree to be contacted about the enquiry.</li>
            </ul>
            <p>
              We also record the page from which the enquiry was sent, to understand which service you were viewing. To
              protect the form against spam and abuse, our server briefly uses your IP address to limit repeated
              submissions; it is not added to your enquiry. Our hosting provider may keep standard technical logs (such as
              IP address, browser type and pages requested) for security and reliability.
            </p>
            <p>Please do not include sensitive personal information or student records in the enquiry form.</p>

            <h2>3. How we use your information</h2>
            <p>We use the information you provide only to:</p>
            <ul>
              <li>respond to your enquiry and contact you about it by phone, WhatsApp or email;</li>
              <li>understand your school&apos;s requirement and discuss possible support; and</li>
              <li>keep a record of enquiries we have received and handled.</li>
            </ul>
            <p>We do not sell your information, and we do not use it for unrelated marketing.</p>

            <h2>4. Consent</h2>
            <p>
              We process the information in your enquiry on the basis of the consent you give when you tick the consent box
              on the form. You can withdraw your consent at any time by contacting us (see section 9). Withdrawing consent
              does not affect anything done before you withdrew it.
            </p>

            <h2>5. Who we share it with</h2>
            <p>
              Your enquiry is transmitted securely to us using service providers that deliver form submissions (for example,
              an email delivery service) and that host this website. They process the information only to provide those
              services to us. We do not otherwise share your information unless required by law.
            </p>
            <p>
              If you contact us through WhatsApp, your messages are also handled under WhatsApp&apos;s own terms and privacy
              policy.
            </p>

            <h2>6. How long we keep it</h2>
            <p>
              We keep enquiry information only for as long as it is needed to respond to and follow up on your enquiry, and
              to meet any legal obligations. After that, it is deleted.
            </p>

            <h2>7. Cookies and analytics</h2>
            <p>
              This website does not use advertising or tracking cookies. If we introduce website analytics in future, we
              will update this section to explain what is collected and how.
            </p>

            <h2>8. Your rights</h2>
            <p>Subject to applicable law, including India&apos;s Digital Personal Data Protection Act, 2023, you may ask us to:</p>
            <ul>
              <li>tell you what personal information we hold about you and how it is used;</li>
              <li>correct or update information that is inaccurate or incomplete;</li>
              <li>delete your information; or</li>
              <li>stop contacting you.</li>
            </ul>
            <p>You may also raise a concern or grievance with us about how your information has been handled.</p>

            <h2>9. Contact</h2>
            <p>
              To exercise your rights or ask a question about this policy, contact Swastik Consultancy by phone on{" "}
              <a href={telHref()}>{formatPhone()}</a>
              {email ? (
                <>
                  {" "}or by email at <a href={`mailto:${email}`}>{email}</a>
                </>
              ) : null}
              .
            </p>

            <h2>10. Security</h2>
            <p>
              This website uses an encrypted (HTTPS) connection, and enquiries are sent to us over secure channels. No method
              of transmission or storage is completely secure, but we take reasonable steps to protect your information.
            </p>

            <h2>11. Changes to this policy</h2>
            <p>
              We may update this policy from time to time. The &ldquo;last updated&rdquo; date above shows when it was last
              changed.
            </p>

            <p className="mt-12">
              <Link href="/contact">Back to the contact page</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
