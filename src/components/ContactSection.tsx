"use client";

import { Mail, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel-glow text-xs font-bold text-[#FF2E79] border border-[#FF2E79]/30 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Support</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Questions, problems or a safety concern? Email us.
          </p>
        </div>

        {/* Support Info Cards */}
        <div className="max-w-2xl mx-auto">
          <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-white/10 space-y-6">
            <h3 className="text-2xl font-extrabold text-white text-center">Contact Info</h3>
            <p className="text-gray-300 text-sm leading-relaxed text-center">
              Please include your user ID so we can help you faster.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 p-4.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-[#FF2E79]/20 border border-[#FF2E79]/40 flex items-center justify-center text-[#FF2E79] shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Support and child safety</p>
                  <p className="text-base font-bold text-white">
                    <a href={`mailto:${SITE.email}`} className="hover:text-pink-400 transition-colors">
                      {SITE.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
