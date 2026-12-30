import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Mail, Section } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy - ${SITE.name}`,
  description: `What data ${SITE.name} collects, why, who processes it, and how to delete it.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      tag="Legal"
      title={`Privacy Policy for ${SITE.name}`}
      intro={<p>This policy explains what the {SITE.name} Android app ({SITE.package}), published by {SITE.developer}, collects, why we use it, and the choices you have.</p>}
    >
      <Section title="1. Information we collect">
        <ul>
          <li><strong>Account details:</strong> your name, email address and profile photo, and other profile details you choose to add. If you sign in with Google, we receive your name, email address and photo from Google.</li>
          <li><strong>Content you create:</strong> posts, photos, comments, room messages and private messages.</li>
          <li><strong>Live audio and video:</strong> your camera and microphone are sent to other people in the room while you are live or on a seat.</li>
          <li><strong>Activity:</strong> rooms you host, gifts sent and received, coin and diamond balances, purchases in the app, top-up and withdrawal requests, follows and levels.</li>
          <li><strong>Device details:</strong> a device ID and device model, used to protect accounts and enforce bans, and a notification token.</li>
          <li><strong>Reports and support requests:</strong> what you send us when you report someone or ask for help.</li>
        </ul>
      </Section>
      <Section title="2. App permissions">
        <ul>
          <li><strong>Camera:</strong> to go live with video and take photos.</li>
          <li><strong>Microphone:</strong> to speak in live and voice rooms.</li>
          <li><strong>Bluetooth:</strong> to use Bluetooth headsets in rooms.</li>
          <li><strong>Notifications:</strong> to tell you about messages, live rooms and account updates.</li>
          <li><strong>Foreground service:</strong> to keep a room running while you use another app. A notification is shown while this happens.</li>
        </ul>
        <p>You can turn permissions off in your phone settings. The related features will stop working.</p>
      </Section>
      <Section title="3. How we use information">
        <ul>
          <li>To run your account, rooms, chat, gifts, games and rankings.</li>
          <li>To process top-up and withdrawal requests.</li>
          <li>To review reports, enforce our rules, and prevent fraud and abuse.</li>
          <li>To answer support requests and send notifications.</li>
        </ul>
      </Section>
      <Section title="4. Who can see or process your information">
        <ul>
          <li><strong>Other users</strong> can see your public profile, posts, level, rankings, and what you say and do in rooms.</li>
          <li><strong>Google Firebase</strong> provides sign-in, databases, storage and notifications (<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>).</li>
          <li><strong>LiveKit</strong> technology carries live audio and video (<a href="https://livekit.io/legal/privacy-policy" target="_blank" rel="noopener noreferrer">LiveKit Privacy Policy</a>).</li>
          <li><strong>YouTube</strong> provides videos that you play in a room.</li>
          <li><strong>Authorities</strong>, when the law requires it or when a child or another person is at risk.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </Section>
      <Section title="5. Keeping and deleting data">
        <p>We keep your data while your account is open. You can ask us to delete it at any time: see <Link href="/account-delete">Delete your account</Link>. We complete deletion within 30 days, and may keep limited payment and safety records when we need them for legal, accounting, fraud-prevention or safety reasons.</p>
      </Section>
      <Section title="6. Children">
        <p>{SITE.name} is only for people aged <strong>18 and over</strong>. We do not knowingly collect data from anyone under 18. If you believe a minor has an account, email <Mail subject="Child Safety Report" /> and we will close it. See our <Link href="/child-safety-standards">Child Safety Standards</Link>.</p>
      </Section>
      <Section title="7. Security">
        <p>Data is encrypted while it travels between the app and our service providers, and access is limited by access rules. No online service can promise complete security, so please use a strong password and do not share it.</p>
      </Section>
      <Section title="8. Changes and contact">
        <p>If this policy changes, we will update this page and the date at the top. For privacy questions, email <Mail subject="Privacy Question" />.</p>
      </Section>
    </LegalPage>
  );
}
