"use client";

import { motion } from "framer-motion";
import {
  Video,
  Mic,
  Swords,
  Gift,
  MessageCircle,
  Trophy,
  Music,
  Gamepad2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Video,
    title: "Live Video Streaming",
    description:
      "Broadcast live in real time, showcase your talent, and connect face-to-face with your audience.",
    color: "from-[#FF2E79] to-[#C026D3]",
  },
  {
    icon: Mic,
    title: "Voice & Party Rooms",
    description:
      "Host multi-seat audio rooms with custom room themes, talk with friends, and enjoy lively group hangouts.",
    color: "from-[#C026D3] to-[#7C3AED]",
  },
  {
    icon: Swords,
    title: "PK Battle",
    description:
      "Challenge fellow hosts in live head-to-head PK matches while fans cheer and send gifts to boost your score.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Gift,
    title: "Virtual Gifts & VIP Store",
    description:
      "Send animated SVGA gifts, collect exclusive VIP badges, avatar frames, and dazzling entrance effects.",
    color: "from-amber-400 to-orange-600",
  },
  {
    icon: MessageCircle,
    title: "Real-Time Chat & Inbox",
    description:
      "Connect through instant private messaging, voice notes, room comments, and shareable room links.",
    color: "from-purple-500 to-indigo-600",
  },
  {
    icon: Trophy,
    title: "Rankings, Levels & Rewards",
    description:
      "Level up your profile, climb live host and gifter leaderboards, and earn daily rewards.",
    color: "from-amber-500 to-yellow-500",
  },
  {
    icon: Music,
    title: "Music & Watch Together",
    description:
      "Play local songs or YouTube music synced live inside your room so everyone enjoys the vibe together.",
    color: "from-emerald-400 to-teal-600",
  },
  {
    icon: Gamepad2,
    title: "Interactive Mini Games",
    description:
      "Enjoy exciting in-room games including Animal Game, Greedy Lion, Teen Patti, and Spinner.",
    color: "from-[#FF2E79] to-amber-500",
  },
  {
    icon: ShieldCheck,
    title: "Safety & Moderation",
    description:
      "Room moderation, blocking tools, agency support, and strict 18+ safety enforcement across the community.",
    color: "from-blue-500 to-indigo-600",
  },
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel-glow text-xs font-bold text-[#FF2E79] border border-[#FF2E79]/30 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Key Features of Real Live</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Streaming, Social &amp; Games{" "}
            <span className="text-gradient">in One App</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Everything built into Real Live — from HD live video and voice party rooms to PK battles, music rooms, and mini games.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-6 sm:p-8 rounded-3xl glass-panel border border-white/10 hover:border-[#FF2E79]/60 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl"
              >
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 rounded-full bg-[#FF2E79]/10 group-hover:bg-[#FF2E79]/25 blur-2xl transition-all duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} p-[1px] shadow-lg shadow-[#FF2E79]/20 group-hover:shadow-[#FF2E79]/40 transition-all duration-300`}
                    >
                      <div className="w-full h-full bg-[#120C2C] rounded-[15px] flex items-center justify-center text-white">
                        <Icon className="w-6 h-6 transform group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold text-white mb-3 group-hover:text-pink-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
