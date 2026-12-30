import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

export function Mail({ subject }: { subject?: string }) {
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return (
    <a href={`mailto:${SITE.email}${q}`} className="text-[#FF6BA0] underline break-all">
      {SITE.email}
    </a>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3 border-b border-white/5 pb-6 last:border-0 last:pb-0 [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-5 [&_ol]:pl-5 [&_ul]:space-y-2 [&_ol]:space-y-2 [&_strong]:text-white [&_a]:text-[#FF6BA0] [&_a]:underline">
      <h2 className="text-xl sm:text-2xl font-bold text-white">{title}</h2>
      {children}
    </section>
  );
}

export default function LegalPage({
  tag,
  title,
  intro,
  children,
}: {
  tag: string;
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="pt-28 sm:pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <article className="p-6 sm:p-12 rounded-3xl glass-panel border border-white/10 space-y-8">
        <header className="space-y-4 border-b border-white/10 pb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FF2E79]/20 text-[#FF8FB7] text-xs font-bold uppercase tracking-wider">
            {tag}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">{title}</h1>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-400">
            <p>App: <span className="text-gray-200">{SITE.name}</span></p>
            <p>Developer: <span className="text-gray-200">{SITE.developer}</span></p>
            <p>Package: <code className="text-gray-200">{SITE.package}</code></p>
            <p>Last updated: <span className="text-gray-200">{SITE.updated}</span></p>
          </div>
          <div className="text-gray-300 text-sm sm:text-base leading-relaxed">{intro}</div>
        </header>
        <div className="space-y-8 text-gray-300 text-sm sm:text-base leading-relaxed">{children}</div>
      </article>
    </div>
  );
}
