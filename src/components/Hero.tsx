"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { Download, Sparkles, Shield, UserCheck, Video } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-32 pb-20 lg:pb-32 overflow-hidden text-center">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 sm:space-y-8 flex flex-col items-center"
        >
          <Image
            src="/logo.png"
            alt="Real Live logo"
            width={176}
            height={176}
            priority
            unoptimized
            className="w-32 h-32 sm:w-44 sm:h-44 object-contain drop-shadow-[0_10px_40px_rgba(255,46,121,0.45)] rounded-3xl"
          />

          {/* Top Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel-glow text-xs sm:text-sm font-semibold text-pink-200 border border-[#FF2E79]/40 shadow-lg shadow-[#FF2E79]/10"
          >
            <Sparkles
              className="w-4 h-4 text-[#FF2E79] animate-spin"
              style={{ animationDuration: "6s" }}
            />
            <span>Welcome to Real Live – Stream, Connect &amp; Play Together!</span>
          </motion.div>

          {/* Headline */}
          <div className="space-y-3 max-w-4xl">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08]">
              <span className="block text-white">Go Live. Meet Friends.</span>
              <span className="block text-gradient">Share Real Moments.</span>
              <span className="block text-gradient-gold">Enjoy Nonstop Fun!</span>
            </h1>
          </div>

          {/* Subheadline */}
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto font-normal leading-relaxed">
            Real Live brings live video streaming, interactive voice party rooms, thrilling PK battles, animated virtual gifts, music rooms, and social gaming together in one vibrant platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full sm:w-auto">
            <Link
              href="/download"
              className="w-full sm:w-auto px-9 py-4 rounded-full font-bold text-base text-white btn-gradient flex items-center justify-center gap-3 group relative overflow-hidden shadow-2xl shadow-pink-500/30 hover:shadow-pink-500/50 transition-all duration-300"
            >
              <Download className="w-5 h-5 transform group-hover:-translate-y-0.5 transition-transform" />
              <span>Download Real Live</span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </Link>

            <Link
              href="/#features"
              className="w-full sm:w-auto px-9 py-4 rounded-full font-semibold text-base text-gray-200 glass-panel hover:bg-white/[0.08] hover:text-white border border-white/15 flex items-center justify-center gap-3 transition-all duration-300"
            >
              <Sparkles className="w-5 h-5 text-[#FF2E79]" />
              <span>Explore Features</span>
            </Link>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-gray-300 text-xs sm:text-sm mt-4">
            <span className="flex items-center gap-2">
              <Video className="w-4 h-4 text-pink-400" />
              HD Live Video &amp; Voice Rooms
            </span>
            <Link
              href="/child-safety-standards"
              className="flex items-center gap-2 hover:text-white"
            >
              <Shield className="w-4 h-4 text-emerald-400" />
              Child Safety Standards
            </Link>
            <span className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-amber-400" />
              18+ Verified Community
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
