import { createFileRoute } from "@tanstack/react-router";
import { LegalLink, LegalList, LegalPage, LegalSection } from "@/components/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions — Tellyscope" },
      { name: "description", content: "The terms governing business use of Tellyscope's television advert monitoring, reporting and evidence service." },
      { property: "og:title", content: "Terms and Conditions — Tellyscope" },
      { property: "og:description", content: "The terms governing business use of Tellyscope's television advert monitoring, reporting and evidence service." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://tellyscope.co.uk/terms/" },
      { property: "og:image", content: "https://tellyscope.co.uk/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://tellyscope.co.uk/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://tellyscope.co.uk/terms/" }],
  }),
  component: TermsAndConditions,
});

function TermsAndConditions() {
  return (
    <LegalPage title="Terms and Conditions">
      <LegalSection title="1. About these terms">
        <p>These terms are an agreement between Tellyscope Media Solutions Limited (&quot;Tellyscope&quot;, &quot;we&quot;, &quot;us&quot;), registered in England and Wales under company number 17550742, and you. By creating an account or using Tellyscope you accept them. Tellyscope is for business use only. By signing up you confirm that you are acting for a business or organisation and have authority to bind it.</p>
      </LegalSection>

      <LegalSection title="2. The service">
        <p>Tellyscope monitors UK television channels, detects adverts, and produces reports and evidence about when your adverts were broadcast (&quot;the Service&quot;). We may improve, change or withdraw features, with notice where a change materially reduces the Service.</p>
      </LegalSection>

      <LegalSection title="3. Your account">
        <p>Keep your log-in details secure. You are responsible for activity under your account and for the people you allow to use it. Tell us promptly if you suspect misuse. Information you give us must be accurate.</p>
      </LegalSection>

      <LegalSection title="4. Your content">
        <p>You keep ownership of your adverts, creative files, campaign information and other material (&quot;Your Content&quot;). You give us a licence to store, copy and analyse it, create audio and visual fingerprints from it, and display it to you, only so we can provide the Service. You confirm that you have the rights to upload Your Content, and that it does not infringe anyone&apos;s rights. You are responsible for your adverts complying with UK advertising rules, including the UK Code of Broadcast Advertising (BCAP Code), and for obtaining any clearance required from Clearcast or the broadcaster before they are broadcast.</p>
      </LegalSection>

      <LegalSection title="5. Fees and payment">
        <p>Fees are agreed per order and set out in your order. We invoice in pounds sterling as set out in your order, plus VAT at the applicable UK rate, payable within 30 days. If you pay late, we may charge interest and recovery costs under the Late Payment of Commercial Debts (Interest) Act 1998, and may suspend the Service after giving you notice. Fees are not refundable except where stated in your order or required by law.</p>
      </LegalSection>

      <LegalSection title="6. Coverage, accuracy and what our reports mean">
        <p>We aim to report honestly, and you should understand the limits of any monitoring service:</p>
        <LegalList>
          <li><strong className="font-semibold text-foreground">No guarantee of detection.</strong> We do not guarantee that every broadcast of your advert will be detected, or that every detection is correct. Detections carry a confidence score and a classification, and some will be marked ambiguous or probable.</li>
          <li><strong className="font-semibold text-foreground">Gaps in monitoring.</strong> Our monitoring can have gaps, for example from signal loss, equipment faults, or channels we cannot receive. Where there is a gap, we mark it as a gap. &quot;Not detected&quot; means we did not detect your advert during periods of verified coverage. It does not prove the advert did not air. Time with no coverage is shown as unverified.</li>
          <li><strong className="font-semibold text-foreground">Channel coverage.</strong> We list which channels we monitor and how. Some channels, including encrypted pay-TV channels, may be covered only by broadcaster-supplied logs or not covered at all. Any report based on broadcaster logs is labelled as such and is not independently verified by us.</li>
          <li><strong className="font-semibold text-foreground">Addressable advertising.</strong> Some platforms replace adverts for individual households. We verify the standard broadcast feed we receive. We cannot see what individual homes were shown, and we will say so where this applies.</li>
          <li><strong className="font-semibold text-foreground">Our reports are not legal, financial or regulatory advice.</strong> Before you use a report to dispute an invoice, claim a refund or make a complaint, check it against your own records and the broadcaster&apos;s logs. We are not responsible for decisions you make based on a report alone.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="7. Broadcast content and evidence">
        <p>Evidence clips and frames come from television broadcasts that belong to the broadcasters and other rights holders. We supply them to you only as evidence that your advert aired. You may use them internally and in discussions with the relevant broadcaster, media agency or regulator. You may not publish, sell, broadcast or otherwise redistribute them without the rights holders&apos; permission. We keep evidence for the periods in our <LegalLink href="/privacy">Privacy Policy</LegalLink>.</p>
      </LegalSection>

      <LegalSection title="8. Acceptable use">
        <p>You must not: break the law; upload malicious files; try to access other customers&apos; data; reverse-engineer or copy the Service; use it to build a competing service; overload or disrupt it; or resell it without our written agreement.</p>
      </LegalSection>

      <LegalSection title="9. Our intellectual property">
        <p>We own the Service, its software, detection methods, reports&apos; format and our branding. You may not copy or reuse them except as these terms allow. Your reports and evidence are yours to use for your business, subject to section 7.</p>
      </LegalSection>

      <LegalSection title="10. Confidentiality">
        <p>Each of us will keep the other&apos;s confidential information private and use it only for the Service, except where the law requires disclosure. This does not apply to information that is public through no fault of ours or that we received lawfully from someone else.</p>
      </LegalSection>

      <LegalSection title="11. Data protection">
        <p>We process personal information as described in our <LegalLink href="/privacy">Privacy Policy</LegalLink>. If Your Content contains personal information about others, you confirm that you have the right to share it with us. If we act as your processor for any personal information, we will agree a data processing agreement with you on request.</p>
      </LegalSection>

      <LegalSection title="12. Availability">
        <p>We aim to keep the Service available but do not promise it will be uninterrupted or error-free. We may carry out maintenance and will try to give notice of planned downtime.</p>
      </LegalSection>

      <LegalSection title="13. Liability">
        <p>Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or for anything that cannot be limited by law. Subject to that:</p>
        <LegalList>
          <li>we are not liable for loss of profit, revenue, business, goodwill or data, or for indirect or consequential loss;</li>
          <li>our total liability for anything arising from the Service in any 12-month period is limited to the fees you paid us in that period; and</li>
          <li>we are not responsible for broadcaster errors, the content of broadcasts, or failures outside our reasonable control.</li>
        </LegalList>
        <p>We both agree that these limits are fair and reasonable, taking into account the price and the nature of the Service (the test under the Unfair Contract Terms Act 1977).</p>
      </LegalSection>

      <LegalSection title="14. Ending the agreement">
        <p>You can close your account at any time, subject to any minimum term in your order. We may suspend or end your access immediately if you seriously breach these terms or fail to pay after notice. On ending, you can export your reports and evidence for 30 days, then we will delete your account data in line with our <LegalLink href="/privacy">Privacy Policy</LegalLink>. Sections that should continue, such as 7, 9, 10, 13 and 16, continue after the agreement ends.</p>
      </LegalSection>

      <LegalSection title="15. Changes to these terms">
        <p>We may update these terms. We will give you at least 30 days&apos; notice of material changes by email or in the Service. If you keep using the Service after the change takes effect, you accept the updated terms.</p>
      </LegalSection>

      <LegalSection title="16. Governing law">
        <p>These terms are governed by the law of England and Wales, and the courts of England and Wales have exclusive jurisdiction, except that either of us may seek urgent court orders anywhere. Nobody other than you and us has any right to enforce these terms under the Contracts (Rights of Third Parties) Act 1999.</p>
      </LegalSection>

      <LegalSection title="17. Contact">
        <p>Tellyscope Media Solutions Limited, a company registered in England and Wales under number 17550742. Registered office: 20, 4th Floor Lilly House, Waldram Crescent, London, SE23 3LW. VAT number: 21481 20685. Email: <LegalLink href="mailto:stewart@tellyscope.co.uk">stewart@tellyscope.co.uk</LegalLink></p>
      </LegalSection>
    </LegalPage>
  );
}
