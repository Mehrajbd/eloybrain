"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, PlayCircle, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";

const programs = [
  {
    id: "prog_001",
    type: "BEGINNER TO PRO",
    title: "30 Days of AI Masterclass: Tools & Trends",
    description: "Master the art of creating high-converting commercial videos and cinematic content using advanced AI video generation and editing tools like Synthesia, Runway, and Midjourney.",
    image: "/images/prog-bootcamp.png",
    fullWidth: true,
  },
  {
    id: "prog_002",
    type: "INTERMEDIATE",
    title: "Machine Learning For Developers",
    description: "Learn to use AI to automate communication, analyze client sentiment, and build stronger, data-driven professional relationships using AI-powered CRM tools.",
    image: "/images/ai-main.png",
    fullWidth: false,
  },
  {
    id: "prog_003",
    type: "ADVANCED",
    title: "AI For Research and Data Analysis",
    description: "Integrate AI into your daily business operations to boost efficiency, reduce overhead, and scale your growth exponentially through clever workflow automations.",
    image: "/images/ai-2.png",
    fullWidth: false,
  },
  {
    id: "prog_004",
    type: "BEGINNER",
    title: "Future Trends in AI Content Creation",
    description: "Explore the emerging landscape of AI tools and how they are reshaping the future of content creation and digital marketing.",
    image: "/images/prog-bootcamp.png",
    fullWidth: false,
  }
];

export default function ProgramsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-eb-dark">
      <Navbar />
      
      <main className="flex-grow pt-24 md:pt-32 pb-16 md:pb-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 md:mb-20">
            <span className="text-eb-lime text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
              FEATURED PROGRAMS
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Shaping the Future <br className="hidden md:block" /> with AI
            </h1>
          </div>

          {/* Programs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((prog, i) => (
              <motion.div
                key={prog.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="col-span-1"
              >
                <div className="group relative bg-[#12072D]/80 border border-white/5 rounded-[2rem] overflow-hidden hover:border-eb-lime/20 transition-all duration-500 hover:shadow-2xl hover:shadow-eb-lime/5 h-full flex flex-col">
                    {/* Image Section */}
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={prog.image}
                        alt={prog.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-purple-600 text-white text-[10px] font-bold px-2 py-1 rounded tracking-wider uppercase">
                          {prog.type}
                        </span>
                      </div>
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#12072D] via-transparent to-transparent opacity-80" />
                    </div>

                    {/* Content Section */}
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-4 mb-4 text-[11px] text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {prog.id === "prog_001" ? "30 Days" : "6 weeks"}
                        </span>
                        <span className="flex items-center gap-1 text-eb-lime">
                          {Array.from({length: 5}).map((_, i) => (i === 4 && prog.id !== "prog_001" ? <Check key={i} className="w-3 h-3 text-slate-500" /> : <Check key={i} className="w-3 h-3" />))}
                          5
                        </span>
                      </div>

                      <h2 className="font-bold text-white mb-6 text-xl group-hover:text-eb-lime transition-colors line-clamp-2">
                        {prog.title}
                      </h2>
                      
                      <div className="mt-auto">
                        <Link href={`/programs/${prog.id}`}>
                            <button className="flex items-center gap-2 text-eb-lime text-xs font-bold tracking-widest uppercase hover:gap-3 transition-all duration-300">
                                KNOW MORE
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </Link>
                      </div>
                    </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
