"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function Features() {
  return (
    <section id="programs" className="py-24 px-4 bg-eb-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
           <span className="text-eb-lime text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
            FEATURED PROGRAMS
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Shaping the Future <br /> with AI
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Main Large Program Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-2 glass-card rounded-[2.5rem] overflow-hidden group border border-white/5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="text-eb-lime text-xs font-bold mb-4 block">BOOTCAMP</span>
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 group-hover:text-eb-lime transition-colors">
                  AI-Powered Commercial <br /> Video Production
                </h3>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                  Master the art of creating high-converting commercial videos and cinematic 
                  content using advanced AI video generation and editing tools.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                    <div className="flex items-center gap-2">
                        <Check className="text-eb-lime w-4 h-4" />
                        <span className="text-slate-300 text-sm">AI Model Development</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Check className="text-eb-lime w-4 h-4" />
                        <span className="text-slate-300 text-sm">Hands-on Machine Learning</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Check className="text-eb-lime w-4 h-4" />
                        <span className="text-slate-300 text-sm">Python for AI</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Check className="text-eb-lime w-4 h-4" />
                        <span className="text-slate-300 text-sm">Deep Learning Training</span>
                    </div>
                </div>
                <Link href="/programs">
                  <Button variant="primary" size="lg" className="w-fit rounded-full px-8 font-bold text-xs tracking-widest uppercase">
                    LEARN MORE
                  </Button>
                </Link>
              </div>
              <div className="relative min-h-[300px] md:min-h-full overflow-hidden">
                <Image
                  src="/images/prog-bootcamp.png"
                  alt="ML Bootcamp"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                 {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-eb-lime/90 flex items-center justify-center cursor-pointer shadow-lg">
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-black border-b-[8px] border-b-transparent ml-1" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Smaller Program Card 1 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-[2.5rem] overflow-hidden group border border-white/5 flex flex-col"
          >
             <div className="relative h-[280px] overflow-hidden">
                <Image
                  src="/images/ai-main.png"
                  alt="AI Fundamentals"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                 {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-eb-lime/90 flex items-center justify-center cursor-pointer shadow-lg">
                    <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[12px] border-l-black border-b-[6px] border-b-transparent ml-1" />
                  </div>
                </div>
              </div>
              <div className="p-8">
                <span className="text-eb-lime text-xs font-bold mb-4 block uppercase tracking-widest">MASTERCLASS</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-eb-lime transition-colors">
                  AI for Client CRM & <br /> Relation Management
                </h3>
                <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                   Learn to use AI to automate communication, analyze client sentiment,
                   and build stronger, data-driven professional relationships.
                </p>
                <Link href="/programs">
                  <Button variant="primary" size="md" className="rounded-full px-8 font-bold text-xs tracking-widest uppercase">
                    LEARN MORE
                  </Button>
                </Link>
              </div>
          </motion.div>

          {/* Smaller Program Card 2 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-[2.5rem] overflow-hidden group border border-white/5 flex flex-col"
          >
             <div className="relative h-[280px] overflow-hidden">
                <Image
                  src="/images/ai-2.png"
                  alt="AI for Business"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                 {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-eb-lime/90 flex items-center justify-center cursor-pointer shadow-lg">
                    <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[12px] border-l-black border-b-[6px] border-b-transparent ml-1" />
                  </div>
                </div>
              </div>
              <div className="p-8">
                <span className="text-eb-lime text-xs font-bold mb-4 block uppercase tracking-widest">MASTERCLASS</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-eb-lime transition-colors">
                  Scaling Small Business <br /> with AI Automation
                </h3>
                <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                   Integrate AI into your daily business operations to boost efficiency,
                   reduce overhead, and scale your growth exponentially.
                </p>
                <Link href="/programs">
                  <Button variant="primary" size="md" className="rounded-full px-8 font-bold text-xs tracking-widest uppercase">
                    LEARN MORE
                  </Button>
                </Link>
              </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
