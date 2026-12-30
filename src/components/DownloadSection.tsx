"use client";

import Image from "next/image";
import { CheckCircle, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";

export default function DownloadSection() {
  return (
    <section id="download" className="py-24 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[40px] bg-gradient-to-r from-[#3A0F45] via-[#1D1030] to-[#120C2C] p-8 sm:p-14 lg:p-20 border border-[#FF2E79]/40 shadow-2xl shadow-[#FF2E79]/20 overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#FF2E79]/30 blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#7C3AED]/40 blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel-glow text-xs font-bold text-[#FF2E79] border border-[#FF2E79]/40 uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                <span>Join the Real Live Community!</span>
              </div>

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
                Download <span className="text-gradient">Real Live Now</span>
              </h2>

              <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal">
                Start your live-streaming journey today. Host video or voice rooms, challenge rivals in PK battles, send gifts, and meet new friends.
              </p>

              <p className="text-sm font-bold text-pink-300">
                Real Live – {SITE.tagline}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs sm:text-sm text-gray-300 pt-1">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#FF2E79]" />
                  <span>Live video &amp; voice rooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#FF2E79]" />
                  <span>PK battles &amp; mini games</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#FF2E79]" />
                  <span>Free on Google Play</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
                <a
                  href={SITE.play}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center gap-3 transition-all duration-300 shadow-lg group"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#FF2E79] to-[#C026D3] flex items-center justify-center font-bold text-white text-sm">
                    ▶
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                      GET IT ON
                    </p>
                    <p className="text-sm font-extrabold text-white group-hover:text-pink-300 transition-colors">
                      Google Play
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <Image
                src="/logo.png"
                alt="Real Live logo"
                width={280}
                height={280}
                unoptimized
                className="w-48 sm:w-64 h-auto object-contain rounded-3xl drop-shadow-[0_12px_40px_rgba(255,46,121,0.35)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
