import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Mail, Section } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms & Conditions - ${SITE.name}`,
  description: `The rules for using the ${SITE.name} app.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalPage tag="Legal" title="Terms & Conditions" intro={<p>By creating an account or using {SITE.name}, you agree to these terms. If you do not agree, please do not use the app.</p>}>
      <Section title="1. Who can use the app">
        <p>You must be at least <strong>18 years old</strong>. You are responsible for your account and for keeping your password private.</p>
      </Section>
      <Section title="2. Your behaviour">
        <p>You must follow our <Link href="/community-guidelines">Community Guidelines</Link> and <Link href="/child-safety-standards">Child Safety Standards</Link>. Child sexual abuse and exploitation, nudity, harassment, threats, fraud and illegal activity are not allowed.</p>
      </Section>
      <Section title="3. Your content">
        <p>You keep ownership of what you create. You allow us to show and transmit it so the app can work. Only share content that you have the right to use.</p>
      </Section>
      <Section title="4. Coins, diamonds and virtual items">
        <ul>
          <li>Coins, gifts, VIP, frames and entries are virtual items for use inside {SITE.name}. They are not money and you do not own them outside the app.</li>
          <li>In-app games use virtual coins for entertainment.</li>
          <li>Host and agency earnings and withdrawals follow the limits and approval steps shown in the app.</li>
          <li>We may cancel items or balances gained through fraud, errors or abuse.</li>
        </ul>
        <p>See the <Link href="/refund-policy">Refund Policy</Link>.</p>
      </Section>
      <Section title="5. Suspension and closing accounts">
        <p>We may end a live room, remove content, or suspend or ban an account or device that breaks these terms. You can close your account at any time: see <Link href="/account-delete">Delete your account</Link>.</p>
      </Section>
      <Section title="6. Service and liability">
        <p>We work to keep {SITE.name} running, but we cannot promise it will always be available or free of errors. As far as the law allows, we are not responsible for what users say or do in the app.</p>
      </Section>
      <Section title="7. Changes and contact">
        <p>We may update these terms. The date at the top shows the latest version. Questions: <Mail subject="Terms Question" />.</p>
      </Section>
    </LegalPage>
  );
}
