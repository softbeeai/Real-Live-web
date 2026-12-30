import type { Metadata } from "next";
import LegalPage, { Mail, Section } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Cookie Policy - ${SITE.name}`,
  description: `Cookies on the ${SITE.name} website.`,
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePage() {
  return (
    <LegalPage tag="Legal" title="Cookie policy" intro={<p>This page is about the {SITE.name} website. The app is covered by our Privacy Policy.</p>}>
      <Section title="We do not set cookies">
        <p>This website has no sign-in, no advertising and no analytics, and it does not set cookies. If that changes, we will update this page first.</p>
      </Section>
      <Section title="Links to other sites">
        <p>Google Play and other sites we link to have their own cookie policies.</p>
      </Section>
      <Section title="Contact">
        <p>Questions: <Mail subject="Cookie Question" />.</p>
      </Section>
    </LegalPage>
  );
}
