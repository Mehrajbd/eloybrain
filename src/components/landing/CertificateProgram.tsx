"use client";

import { motion } from "framer-motion";
import { Award, Zap, Clock, ShieldCheck } from "lucide-react";
import Image from "next/image";

const dailyTopics = [
  { day: 1, name: "ChatGPT", logo: "🤖", color: "bg-emerald-500/20 text-emerald-400" },
  { day: 2, name: "Gemini", logo: "✨", color: "bg-blue-500/20 text-blue-400" },
  { day: 3, name: "Claude", logo: "🧠", color: "bg-orange-500/20 text-orange-400" },
  { day: 4, name: "Midjourney", logo: "🎨", color: "bg-purple-500/20 text-purple-400" },
  { day: 5, name: "Synthesia", logo: "🎥", color: "bg-pink-500/20 text-pink-400" },
  { day: 6, name: "Perplexity", logo: "🔍", color: "bg-cyan-500/20 text-cyan-400" },
  { day: 7, name: "Canva Magic Studio", logo: "🪄", color: "bg-indigo-500/20 text-indigo-400" },
  { day: 8, name: "DALL-E 3", logo: "🖼️", color: "bg-rose-500/20 text-rose-400" },
  { day: 9, name: "Jasper", logo: "✍️", color: "bg-violet-500/20 text-violet-400" },
  { day: 10, name: "Notion AI", logo: "📝", color: "bg-slate-500/20 text-slate-300" },
  { day: 11, name: "Grok", logo: "⚡", color: "bg-white/10 text-white" },
  { day: 12, name: "Copilot", logo: "💻", color: "bg-sky-500/20 text-sky-400" },
  { day: 13, name: "Fathom", logo: "📊", color: "bg-blue-600/20 text-blue-300" },
  { day: 14, name: "Zapier AI", logo: "⚙️", color: "bg-orange-600/20 text-orange-300" },
  { day: 15, name: "Beautiful.ai", logo: "📈", color: "bg-cyan-400/20 text-cyan-300" },
];

export default function CertificateProgram() {
  return (
    <section className="py-24 px-4 bg-[#0A0118] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-eb-purple/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        {/* Header Section */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-4 italic tracking-tight">
            AI Certificate Program
          </h2>
          <p className="text-eb-lime text-xl md:text-2xl font-medium mb-12">
            especially if you&apos;re over 40.
          </p>

          <div className="space-y-6 max-w-3xl mx-auto">
             <p className="text-slate-300 text-lg md:text-2xl font-light leading-relaxed">
              <span className="text-white font-bold">28 days. 15 minutes a day.</span> In 1 week — you&apos;ll feel unstoppable. 
              In 2 weeks — you&apos;ll know more than 90% of your colleagues. 
              In 1 month — <span className="text-white font-bold italic underline decoration-eb-lime">certificate.</span>
            </p>
          </div>
        </motion.div>

        {/* Days Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 md:gap-8 mb-16">
          {dailyTopics.map((topic, i) => (
            <motion.div
              key={topic.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col items-center group cursor-pointer"
            >
              <span className="text-[10px] text-slate-500 font-bold mb-3 uppercase tracking-tighter">
                Day {topic.day}
              </span>
              <div className={`w-14 h-14 md:w-20 md:h-20 rounded-2xl md:rounded-3xl flex items-center justify-center text-2xl md:text-4xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-white/5 ${topic.color} border border-white/5`}>
                {topic.logo}
              </div>
              <span className="mt-3 text-[10px] md:text-xs text-slate-400 font-medium text-center leading-tight max-w-[80px]">
                {topic.name}
              </span>
            </motion.div>
          ))}
          {/* Missing days placeholder */}
          <div className="col-span-3 sm:col-span-5 pt-8">
             <div className="h-px bg-white/5 w-full mb-8" />
          </div>
        </div>

        {/* Footer CTA */}
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
        >
          <button className="text-white font-serif text-2xl tracking-[0.2em] uppercase hover:text-eb-lime transition-colors">
            SEE THE FULL PROGRAM
          </button>
        </motion.div>
      </div>
    </section>
  );
}
