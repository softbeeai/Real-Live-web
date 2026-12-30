import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import DownloadSection from "@/components/DownloadSection";

export const metadata: Metadata = {
  title: "About Us - Real Live",
  description: "About the Real Live live-streaming, voice room, and social entertainment app.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 sm:pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <span className="px-4 py-1.5 rounded-full glass-panel-glow text-xs font-bold text-[#FF2E79] border border-[#FF2E79]/40 uppercase tracking-widest">
          Who We Are
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-white mt-4 mb-6">
          About <span className="text-gradient">Real Live</span>
        </h1>
        <p className="text-gray-300 text-base sm:text-xl max-w-3xl mx-auto">
          Real Live is a social live-streaming and voice entertainment platform where you can connect with people, compete in PK battles, send virtual gifts, and enjoy interactive rooms anytime.
        </p>
      </div>

      <AboutSection />
      <DownloadSection />
    </div>
  );
}
