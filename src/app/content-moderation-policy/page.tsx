import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Mail, Section } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Content Moderation Policy - ${SITE.name}`,
  description: `How ${SITE.name} reviews reports and acts on content that breaks the rules.`,
  alternates: { canonical: "/content-moderation-policy" },
};

export default function ModerationPage() {
  return (
    <LegalPage tag="Community" title="Content moderation policy" intro={<p>How we handle content and behaviour that break our <Link href="/community-guidelines" className="text-[#FF6BA0] underline">Community Guidelines</Link>.</p>}>
      <Section title="How we find problems">
        <p>Mainly through user reports, sent from a user&apos;s profile in the app or by email to <Mail subject="Report" />. Hosts and room admins can also manage who takes part in their rooms.</p>
      </Section>
      <Section title="How we review">
        <p>A person on our team reviews reports. Child safety reports are reviewed first.</p>
      </Section>
      <Section title="What we can do">
        <ul>
          <li>Remove content or end a live room.</li>
          <li>Suspend or permanently ban an account.</li>
          <li>Ban the device, so the person cannot simply open another account.</li>
          <li>Report illegal content to the authorities.</li>
        </ul>
      </Section>
      <Section title="Appeals">
        <p>If you think we made a mistake, email <Mail subject="Appeal" /> with your user ID and explain why. We do not restore accounts banned for child sexual abuse or exploitation.</p>
      </Section>
    </LegalPage>
  );
}
