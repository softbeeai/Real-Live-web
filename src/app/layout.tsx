import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "@/styles/globals.css";
import { SITE } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import MobileFloatingDownload from "@/components/MobileFloatingDownload";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Real Live – Live Video, Voice Party Rooms, PK Battles & Real-Time Chat!",
  description:
    "Welcome to Real Live! Go live, host multi-seat voice party rooms, battle in PK matches, send SVGA gifts, play mini games, and connect with friends worldwide.",
  authors: [{ name: SITE.developer }],
  openGraph: {
    title: "Real Live – Stream, Connect & Play Together!",
    description:
      "Live video streaming, voice party rooms, PK battles, virtual gifts, VIP store, music rooms, and interactive mini games on Android.",
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: "/og.jpg", width: 1024, height: 500, alt: "Real Live" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Live",
    description: "Live Video, Voice Party Rooms, PK Battles, Virtual Gifts & More!",
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/logo.png", shortcut: "/logo.png", apple: "/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className="antialiased bg-[#120C2C] text-white selection:bg-[#FF2E79] selection:text-white">
        <Navbar />
        <main className="relative z-10 min-h-screen">{children}</main>
        <Footer />
        <BackToTop />
        <MobileFloatingDownload />
      </body>
    </html>
  );
}
