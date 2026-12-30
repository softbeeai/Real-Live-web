"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";

const faqData = [
  { question: "How do I install Real Live?", answer: "Open Google Play on your Android phone, search for Real Live and tap Install. You can also use the download button on this page." },
  { question: "Is it free?", answer: "Yes, Real Live is free to download, watch streams, join voice rooms, and go live. Coins for virtual gifts, VIP and profile decorations are optional." },
  { question: "Who can use it?", answer: "Real Live is designed for adults aged 18 and over." },
  { question: "How do I report someone?", answer: `Open the user's profile and tap Report, or email ${SITE.email} with their user ID. If a child is in danger, call your local emergency services first.` },
  { question: "How do I become a host?", answer: "Apply inside the Real Live app to become a host or join an agency. Current steps and earning rules are shown inside the app." },
  { question: "How do I delete my account?", answer: `Email ${SITE.email} from your registered address with the subject "Account Deletion Request". The Delete account page has the full steps.` },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel-glow text-xs font-bold text-[#FF2E79] border border-[#FF2E79]/30 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Short answers to common questions.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl glass-panel transition-all duration-300 overflow-hidden border ${
                  isOpen
                    ? "border-[#FF2E79]/60 bg-[#1D1030]/60 shadow-lg shadow-[#FF2E79]/10"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-base sm:text-lg text-white focus:outline-none"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 transition-colors ${isOpen ? "text-[#FF2E79]" : "text-gray-400"}`} />
                    <span>{item.question}</span>
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center bg-white/[0.06] border border-white/10 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-[#FF2E79] text-white" : "text-gray-400"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 text-gray-300 text-sm sm:text-base leading-relaxed border-t border-white/[0.06]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
