import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Mail, Section } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Data Deletion Policy - ${SITE.name}`,
  description: `How ${SITE.name} deletes personal data, and how to ask for it.`,
  alternates: { canonical: "/data-deletion-policy" },
};

export default function DataDeletionPage() {
  return (
    <LegalPage tag="Account & data" title="Data deletion policy" intro={<p>This page explains how to have some or all of your {SITE.name} data deleted.</p>}>
      <Section title="Delete everything">
        <p>Follow the steps on <Link href="/account-delete">Delete your account</Link>. This removes the account and the personal data linked to it within 30 days.</p>
      </Section>
      <Section title="Delete some data and keep your account">
        <ul>
          <li>You can change your name, photo and other profile details in the app.</li>
          <li>For anything else, email <Mail subject="Data Deletion Request" /> with your user ID and tell us what you want deleted.</li>
        </ul>
      </Section>
      <Section title="Data we may keep">
        <p>We may keep payment, gift and withdrawal records, and safety reports and bans, when we need them for legal, accounting, fraud-prevention or safety reasons.</p>
      </Section>
    </LegalPage>
  );
}
