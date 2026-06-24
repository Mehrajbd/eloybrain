"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Clock, Star, Users, Brain, Shield, Zap, ArrowRight, Play } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { mockPrograms } from "@/lib/mockData";

export default function ProgramDetailsPage() {
  const params = useParams();
  const id = params.id as string;
  const program = mockPrograms.find(p => p.id === id) || mockPrograms[0];

  return (
    <div className="flex flex-col min-h-screen bg-eb-dark text-white">
      <Navbar />

      <main className="flex-grow pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
        {/* Hero Section */}
        <section className="relative px-4 mb-20 md:mb-32">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="flex items-center justify-center lg:justify-start gap-3 mb-6 md:mb-8">
                  <span className="bg-eb-lime/10 text-eb-lime text-[9px] md:text-[10px] font-black px-3 md:px-4 py-1.5 rounded-full tracking-[0.2em] uppercase border border-eb-lime/20">
                    {program.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-eb-lime">
                    <Star className="w-3.5 h-3.5 md:w-4 md:h-4 fill-eb-lime" />
                    <span className="text-xs md:text-sm font-black">{program.rating}</span>
                  </div>
                </div>
[TRUNCATED]
                <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black mb-6 md:mb-8 leading-[1.1] md:leading-tight">
                  {program.title}
                </h1>
                
                <p className="text-slate-400 text-base md:text-lg mb-8 md:mb-12 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {program.description}
                </p>
[TRUNCATED]
                <div className="flex flex-wrap justify-center lg:justify-start gap-3 md:gap-4 mb-10 md:mb-16">
                  <div className="flex items-center gap-2.5 bg-white/5 px-4 md:px-5 py-2.5 md:py-3 rounded-2xl border border-white/10 shadow-sm">
                    <Clock className="w-4 h-4 md:w-5 md:h-5 text-eb-lime" />
                    <span className="text-xs md:text-sm font-bold">{program.totalDays} Days Course</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-white/5 px-4 md:px-5 py-2.5 md:py-3 rounded-2xl border border-white/10 shadow-sm">
                    <Users className="w-4 h-4 md:w-5 md:h-5 text-eb-lime text-emerald-400" />
                    <span className="text-xs md:text-sm font-bold">{program.enrolled.toLocaleString()}+ Enrolled</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-white/5 px-4 md:px-5 py-2.5 md:py-3 rounded-2xl border border-white/10 shadow-sm">
                    <Brain className="w-4 h-4 md:w-5 md:h-5 text-eb-lime text-indigo-400" />
                    <span className="text-xs md:text-sm font-bold uppercase">{program.level}</span>
                  </div>
                </div>

                <Link href="/quiz">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto rounded-2xl md:rounded-full px-8 md:px-12 py-5 md:py-7 text-[10px] md:text-xs font-black tracking-[0.2em] shadow-2xl shadow-eb-lime/10 hover:scale-105 active:scale-95 transition-all">
                    START YOUR {program.totalDays} DAYS QUIZ
                    <ArrowRight className="ml-3 w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative mt-8 lg:mt-0"
              >
                <div className="relative aspect-square sm:aspect-video lg:aspect-square rounded-[2rem] md:rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl ring-1 ring-white/5">
                  <Image
                    src="/images/prog-bootcamp.png"
                    alt={program.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E] via-transparent to-transparent opacity-80" />
                  
                  {/* Floating Lesson Card - Responsive Positioning */}
                  <div className="absolute bottom-4 left-4 right-4 md:bottom-10 md:left-10 md:right-10 bg-white/10 backdrop-blur-xl border border-white/20 p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl">
                    <div className="flex items-center gap-4 md:gap-6">
                      <div className="w-10 h-10 md:w-14 md:h-14 rounded-full md:rounded-2xl bg-eb-lime flex items-center justify-center shadow-lg shadow-eb-lime/20">
                        <Play className="w-5 h-5 md:w-7 md:h-7 text-black fill-black" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[8px] md:text-[10px] text-eb-lime font-black tracking-[0.2em] uppercase mb-1">Previewing Lesson</p>
                        <p className="text-xs md:text-base font-black text-white truncate">Advanced Prompt Engineering</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative Elements - Adjusted for mobile */}
                <div className="absolute -top-10 -right-10 w-32 h-32 md:w-40 md:h-40 bg-eb-lime/20 rounded-full blur-3xl opacity-50 md:opacity-100" />
                <div className="absolute -bottom-10 -left-10 w-48 h-48 md:w-60 md:h-60 bg-purple-600/20 rounded-full blur-3xl opacity-50 md:opacity-100" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Course Features */}
        <section className="px-4 py-20 bg-eb-dark/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-16 text-center">What You&apos;ll Master</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Theoretical Foundations", icon: Brain, desc: "Deep dive into the underlying architecture of modern AI models." },
                { title: "Practical Implementation", icon: Zap, desc: "Hands-on projects using leading AI tools and APIs." },
                { title: "Ethics & Safety", icon: Shield, desc: "Understanding the responsible deployment and limits of AI." }
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/5 border border-white/10 p-8 rounded-[2rem] hover:border-eb-lime/30 transition-colors"
                >
                  <div className="w-14 h-14 rounded-2xl bg-eb-lime/10 flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-eb-lime" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
