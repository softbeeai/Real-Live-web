"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  Radio,
  MessageSquareHeart,
  Star,
  Globe2,
  ShieldCheck,
} from "lucide-react";

const reasons = [
  {
    icon: Smartphone,
    title: "Smooth Mobile Experience",
    text: "Clean, fast, and easy-to-use interface crafted for Android smartphones.",
  },
  {
    icon: Radio,
    title: "Real-Time Live & Voice",
    text: "Low-latency video streaming and crystal-clear multi-seat voice rooms.",
  },
  {
    icon: MessageSquareHeart,
    title: "Vibrant Social Interaction",
    text: "Real-time comments, private chat, mentions, and animated SVGA gifts.",
  },
  {
    icon: Star,
    title: "Host & Agency Opportunities",
    text: "Apply as a host or agency right inside the app and grow on the rankings.",
  },
  {
    icon: Globe2,
    title: "Meet Friends Everywhere",
    text: "Connect with people across regions, share room invites, and celebrate moments together.",
  },
  {
    icon: ShieldCheck,
    title: "Community & Child Safety",
    text: "Clear community rules, room moderators, user reporting, and strict 18+ standards.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Why Choose <span className="text-gradient">Real Live?</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Real Live is a social live-streaming and voice entertainment platform built to help you share talent, host party rooms, and make genuine friends anytime.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-7 rounded-3xl glass-panel border border-white/10 space-y-3"
            >
              <Icon className="w-8 h-8 text-[#FF6BA0]" />
              <h3 className="text-xl font-extrabold text-white">{title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
