import type { Metadata } from "next";
import LegalPage, { Mail, Section } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Copyright Policy - ${SITE.name}`,
  description: `How to report copyright infringement on ${SITE.name}.`,
  alternates: { canonical: "/copyright-policy" },
};

export default function CopyrightPage() {
  return (
    <LegalPage tag="Legal" title="Copyright policy" intro={<p>Please only share music, video, pictures and other content that you have the right to use.</p>}>
      <Section title="Report infringement">
        <p>If your work is used on {SITE.name} without permission, email <Mail subject="Copyright Notice" /> with:</p>
        <ul>
          <li>your name and contact details;</li>
          <li>a description of your work;</li>
          <li>where it appears: the user ID, room ID or a screenshot;</li>
          <li>a statement that you own the work or act for the owner, that you believe the use is not authorised, and that your notice is accurate;</li>
          <li>your signature (typing your full name is fine).</li>
        </ul>
      </Section>
      <Section title="What we do">
        <p>We review the notice and remove content that infringes copyright. Accounts that do this repeatedly may be banned.</p>
      </Section>
      <Section title="If your content was removed by mistake">
        <p>Reply to us at the same email address with your user ID and explain why you have the right to use the content.</p>
      </Section>
    </LegalPage>
  );
}
