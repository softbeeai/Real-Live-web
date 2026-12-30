import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Mail, Section } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Community Guidelines - ${SITE.name}`,
  description: `What is and is not allowed on ${SITE.name}.`,
  alternates: { canonical: "/community-guidelines" },
};

export default function GuidelinesPage() {
  return (
    <LegalPage tag="Community" title="Community Guidelines" intro={<p>These rules apply to live rooms, profiles, posts, comments and private messages.</p>}>
      <Section title="Never allowed">
        <ul>
          <li><strong>Child abuse or exploitation</strong> of any kind. See our <Link href="/child-safety-standards">Child Safety Standards</Link>.</li>
          <li><strong>Nudity or sexual content,</strong> or asking others for it.</li>
          <li><strong>Harassment, threats, hate speech</strong> or bullying.</li>
          <li><strong>Violence, self-harm or dangerous acts.</strong></li>
          <li><strong>Drugs, weapons</strong> or other illegal goods and services.</li>
          <li><strong>Scams, fake identities</strong> or attempts to steal accounts or coins.</li>
          <li><strong>Sharing someone&apos;s private information</strong> or recording them without permission.</li>
        </ul>
      </Section>
      <Section title="People under 18">
        <p>{SITE.name} is for adults aged 18 and over. Minors may not have an account, and must not be put on camera to attract viewers or gifts.</p>
      </Section>
      <Section title="If you see something wrong">
        <p>Open the user&apos;s profile and tap <strong>Report</strong>, or email <Mail subject="Report" /> with the user ID or room ID. If someone is in immediate danger, call your local police. In Bangladesh, call <strong>999</strong>.</p>
      </Section>
      <Section title="What happens when rules are broken">
        <p>We may remove content, end a room, or suspend or ban the account and device. Serious cases are banned straight away.</p>
      </Section>
    </LegalPage>
  );
}
