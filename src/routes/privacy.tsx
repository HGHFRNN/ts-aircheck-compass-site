import { createFileRoute } from "@tanstack/react-router";
import { LegalLink, LegalList, LegalPage, LegalSection, LegalTable } from "@/components/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Tellyscope" },
      { name: "description", content: "How Tellyscope Media Solutions Limited collects, uses, shares and protects personal information." },
      { property: "og:title", content: "Privacy Policy — Tellyscope" },
      { property: "og:description", content: "How Tellyscope Media Solutions Limited collects, uses, shares and protects personal information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://tellyscope.co.uk/privacy/" },
      { property: "og:image", content: "https://tellyscope.co.uk/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://tellyscope.co.uk/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://tellyscope.co.uk/privacy/" }],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy">
      <LegalSection title="1. Who we are">
        <p>This policy explains how Tellyscope Media Solutions Limited (&quot;Tellyscope&quot;, &quot;we&quot;, &quot;us&quot;) uses personal information. We are registered in England and Wales under company number 17550742, with our registered office at 20, 4th Floor Lilly House, Waldram Crescent, London, SE23 3LW. We are the data controller for the information described below. Our VAT number is 21481 20685.</p>
        <p>We handle personal information in line with the UK GDPR, the Data Protection Act 2018 and the Privacy and Electronic Communications Regulations 2003 (PECR), as amended, including by the Data (Use and Access) Act 2025.</p>
        <p>Contact: <LegalLink href="mailto:stewart@tellyscope.co.uk">stewart@tellyscope.co.uk</LegalLink></p>
      </LegalSection>

      <LegalSection title="2. What Tellyscope does">
        <p>Tellyscope is an independent service that monitors UK television channels, detects when clients&apos; adverts were broadcast, and reports the results with supporting evidence.</p>
      </LegalSection>

      <LegalSection title="3. Information we collect">
        <p><strong className="font-semibold text-foreground">Account information.</strong> Name, work email address, job title, company name, telephone number, and billing details.</p>
        <p><strong className="font-semibold text-foreground">Campaign and creative information.</strong> Advert files (video and audio), advert names and IDs, campaign details, expected broadcast schedules, and phone numbers or web addresses that appear in your adverts.</p>
        <p><strong className="font-semibold text-foreground">Service results.</strong> Detection records (channel, date, time, duration, confidence score and classification), evidence clips and still frames, text captured from on-screen graphics, and reports we generate for you.</p>
        <p><strong className="font-semibold text-foreground">Technical information.</strong> IP address, device and browser type, log-in times, pages used, and error logs.</p>
        <p><strong className="font-semibold text-foreground">Communications.</strong> Messages you send to us, and our replies.</p>
        <p><strong className="font-semibold text-foreground">Television broadcasts.</strong> To detect adverts we receive and analyse broadcast television. Broadcasts can include people, such as presenters, actors and members of the public, and personal information in the programme or advert. We use this content only to detect and verify adverts. We do not build profiles of people from it, and we do not identify individuals.</p>
      </LegalSection>

      <LegalSection title="4. How we use it and our legal basis">
        <LegalTable
          headers={["What we do", "Legal basis"]}
          rows={[
            ["Create and manage your account, provide the service and reports", "Contract"],
            ["Take payment and keep financial records", "Contract; legal obligation"],
            ["Detect adverts, store evidence and produce reports", "Contract; legitimate interests in providing and improving an accurate verification service"],
            ["Keep the service secure, prevent misuse, fix errors", "Legitimate interests"],
            ["Send service messages (outages, changes, billing)", "Contract; legitimate interests"],
            ["Send news or offers by email", "Consent where PECR requires it, or legitimate interests for business contacts, with an opt-out in every message"],
            ["Meet legal duties and respond to legal claims", "Legal obligation; legitimate interests"],
          ]}
        />
        <p>We do not sell personal information. We do not use it for automated decisions that have legal or similarly significant effects on individuals. Detection and confidence scores are about adverts, not about people.</p>
      </LegalSection>

      <LegalSection title="5. Who we share it with">
        <p>We use trusted providers to run the service. They act on our instructions:</p>
        <LegalList>
          <li>Code storage, website hosting and application platform: GitHub and Lovable</li>
          <li>Website fonts: Google Fonts. Your browser requests font files from Google, which receives standard request information, including your IP address and browser details.</li>
          <li>Email and communications: our business email provider</li>
          <li>Payments: Zempler Bank, which receives payments into our business account</li>
          <li>Website analytics: Lovable collects visitor analytics for us. Lovable&apos;s analytics uses no cookies, stores nothing on the visitor&apos;s device, doesn&apos;t keep IP addresses and doesn&apos;t identify visitors. It records pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and clicks. Detailed data is kept for 90 days and daily summaries for a year. <LegalLink href="https://lovable.dev/privacy">Lovable&apos;s privacy policy</LegalLink> explains how it handles this data.</li>
        </LegalList>
        <p>We may also share information with professional advisers, insurers, and authorities where the law requires, and with a buyer if our business is sold. We share evidence and reports with you, and with people you authorise inside your organisation. We do not share your campaign or creative information with other clients.</p>
      </LegalSection>

      <LegalSection title="6. International transfers">
        <p>Some providers may process information outside the UK. Where they do, we use safeguards recognised by UK law, such as the UK International Data Transfer Agreement or the UK Addendum to the EU Standard Contractual Clauses, or an adequacy decision.</p>
      </LegalSection>

      <LegalSection title="7. How long we keep it">
        <LegalTable
          headers={["Information", "Retention"]}
          rows={[
            ["Account information", "While your account is active, then 6 years for accounting records"],
            ["Creative files and campaign information", "Until you delete them or 90 days after your account closes"],
            ["Detection records and reports", "12 months, or until you delete them"],
            ["Evidence clips and frames", "Until you delete them, or 90 days after your account closes"],
            ["Rolling broadcast buffer (not linked to a detection)", "Automatically overwritten within 24 hours"],
            ["Technical logs", "90 days"],
          ]}
        />
      </LegalSection>

      <LegalSection title="8. Security">
        <p>We use access controls, encryption in transit, and regular backups, and we limit access to people who need it. No system is completely secure. If a breach affects your personal information, we will tell you and the ICO where the law requires.</p>
      </LegalSection>

      <LegalSection title="9. Your rights">
        <p>Under UK data protection law you can ask us to: tell you what we hold about you; correct it; erase it; restrict or object to our use of it; and give you a copy in a portable format. Where we rely on consent, you can withdraw it at any time. Contact <LegalLink href="mailto:stewart@tellyscope.co.uk">stewart@tellyscope.co.uk</LegalLink>. We will reply within one month. We will acknowledge any data protection complaint within 30 days and keep you informed of progress.</p>
        <p>If you are unhappy with how we handle your information, you can complain to the Information Commissioner&apos;s Office at <LegalLink href="https://ico.org.uk">ico.org.uk</LegalLink> or on <LegalLink href="tel:03031231113">0303 123 1113</LegalLink>. We would appreciate the chance to put things right first.</p>
      </LegalSection>

      <LegalSection title="10. Cookies">
        <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.</p>
        <p>We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn&apos;t identify you.</p>
        <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
        <p>Where you log in to the Service, we use only the cookies and similar storage needed to keep you logged in. These do not need consent. If we add other analytics or marketing cookies later, we will ask for your consent first and update this section. You can block cookies in your browser settings, but parts of the site may stop working.</p>
      </LegalSection>

      <LegalSection title="11. Children">
        <p>Tellyscope is for businesses. It is not intended for anyone under 18, and we do not knowingly collect children&apos;s information.</p>
      </LegalSection>

      <LegalSection title="12. Changes">
        <p>We may update this policy. We will change the date at the top, and tell account holders by email about significant changes.</p>
      </LegalSection>
    </LegalPage>
  );
}
