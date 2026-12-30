import type { Metadata } from "next";
import LegalPage, { Mail, Section } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Refund Policy - ${SITE.name}`,
  description: `Refunds for coins and virtual items on ${SITE.name}.`,
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPage() {
  return (
    <LegalPage tag="Legal" title="Refund policy" intro={<p>This policy covers coins, VIP, frames, entries and other virtual items.</p>}>
      <Section title="General rule">
        <p>Virtual items are delivered to your account straight away. Once they are delivered or used, they are normally not refundable, unless the law says otherwise.</p>
      </Section>
      <Section title="When we will help">
        <ul>
          <li>You paid but the coins did not arrive.</li>
          <li>You were charged twice for the same purchase.</li>
          <li>Someone used your account or payment method without permission.</li>
        </ul>
      </Section>
      <Section title="How to ask">
        <p>Email <Mail subject="Refund Request" /> with your user ID, the date, the amount and the transaction number. Never send your password or PIN.</p>
      </Section>
    </LegalPage>
  );
}
