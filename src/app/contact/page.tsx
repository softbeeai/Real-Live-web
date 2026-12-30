import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us - Real Live",
  description: "Contact Real Live support.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 sm:pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <span className="px-4 py-1.5 rounded-full glass-panel-glow text-xs font-bold text-[#FF2E79] border border-[#FF2E79]/40 uppercase tracking-widest">
          Support
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-white mt-4 mb-6">
          We&apos;re here <span className="text-gradient">to help</span>
        </h1>
        <p className="text-gray-300 text-base sm:text-xl max-w-3xl mx-auto">
          Get help with your account, report a problem or ask a question.
        </p>
      </div>

      <ContactSection />
    </div>
  );
}
