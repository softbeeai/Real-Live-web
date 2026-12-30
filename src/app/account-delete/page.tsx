import type { Metadata } from "next";
import LegalPage, { Mail, Section } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Delete Your Account - ${SITE.name}`,
  description: `How to delete your ${SITE.name} account and the data linked to it.`,
  alternates: { canonical: "/account-delete" },
};

export default function AccountDeletePage() {
  return (
    <LegalPage
      tag="Account & data"
      title="Delete your account"
      intro={<p>You can ask us to delete your {SITE.name} account and the personal data linked to it at any time. You do not need to have the app installed.</p>}
    >
      <Section title="Request deletion by email">
        <ol>
          <li>Email <Mail subject="Account Deletion Request" /> from the email address you use for {SITE.name}.</li>
          <li>Use the subject <strong>&quot;Account Deletion Request&quot;</strong>.</li>
          <li>Write your {SITE.name} user ID and profile name in the message.</li>
        </ol>
        <p>We may ask you a question to confirm that the account is yours before we delete it.</p>
      </Section>
      <Section title="Request deletion in the app">
        <p>In version 4.1.7 and later: open <strong>Profile</strong>, then <strong>Settings</strong>, then <strong>Delete account</strong>, and confirm. If you do not see this option, update the app or use email.</p>
      </Section>
      <Section title="What is deleted">
        <ul>
          <li>Your profile: name, photo, email address and other details you added.</li>
          <li>Your posts and photos.</li>
          <li>Your coins, diamonds, VIP, frames, entries and levels. These cannot be restored.</li>
        </ul>
        <p>We complete deletion within <strong>30 days</strong> of confirming your request.</p>
      </Section>
      <Section title="What we may keep">
        <p>We may keep records of payments, gifts and withdrawals, and records of safety reports and bans, for as long as we need them for legal, accounting, fraud-prevention or safety reasons. Messages you sent to other people may stay in their inbox.</p>
      </Section>
    </LegalPage>
  );
}
