"use client";

import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative bg-[#0D0820] border-t border-white/10 pt-16 pb-12 overflow-hidden z-10">
      
      {/* Background Subtle Radial Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-64 bg-gradient-to-t from-[#FF2E79]/15 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-tr from-[#FF5E3A] via-[#FF2A6D] to-[#9B51E0] p-[2px] shadow-lg shadow-purple-500/25">
                <div className="w-full h-full bg-[#0a0c1a] rounded-[9px] flex items-center justify-center overflow-hidden p-1">
                  <Image src="/logo.png" alt="Real Live Logo" width={36} height={36} unoptimized className="w-full h-full object-contain" />
                </div>
              </div>
              <span className="font-black text-2xl tracking-tight text-white">
                Real <span className="text-[#FF2E79]">Live</span>
              </span>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Go Live, Stream Real Moments, Connect &amp; Play Together! Video streams, voice party rooms, PK battles, and games on Android.
            </p>

            <div className="flex items-center gap-2 text-xs text-gray-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Zero tolerance for child abuse and exploitation</span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/download" className="text-gray-400 hover:text-white transition-colors">Download App</Link>
              </li>
              <li>
                <Link href="/#features" className="text-gray-400 hover:text-white transition-colors">Features</Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Support</Link>
              </li>
            </ul>
          </div>

          {/* Legal & Policies (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">Legal &amp; Trust</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="text-gray-400 hover:text-white transition-colors">Terms &amp; Conditions</Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</Link>
              </li>
              <li>
                <Link href="/community-guidelines" className="text-gray-400 hover:text-white transition-colors">Community Guidelines</Link>
              </li>
              <li>
                <Link href="/child-safety-standards" className="text-gray-400 hover:text-white transition-colors">Child Safety Standards</Link>
              </li>
            </ul>
          </div>

          {/* Account and contact (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">Your account</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/account-delete" className="text-gray-400 hover:text-white transition-colors">Delete account</Link></li>
              <li><Link href="/data-deletion-policy" className="text-gray-400 hover:text-white transition-colors">Data deletion</Link></li>
              <li><Link href="/refund-policy" className="text-gray-400 hover:text-white transition-colors">Refund policy</Link></li>
              <li><Link href="/copyright-policy" className="text-gray-400 hover:text-white transition-colors">Copyright</Link></li>
              <li><Link href="/content-moderation-policy" className="text-gray-400 hover:text-white transition-colors">Moderation</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {SITE.name} by {SITE.developer}. All rights reserved.</p>
          <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
        </div>
      </div>
    </footer>
  );
}
