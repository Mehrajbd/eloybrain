"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Stats() {
  return (
    <section id="about" className="relative py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Image with Badges */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-eb-purple/20 border border-white/5">
            <Image
              src="/images/learning-ai.png"
              alt="AI-Powered Learning"
              width={600}
              height={500}
              className="w-full h-auto object-cover"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-eb-lime flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <Play className="text-black fill-black w-8 h-8 ml-1" />
              </div>
            </div>
          </div>

          {/* Enrolled Badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 -left-6 glass-card py-2 px-4 rounded-xl flex items-center gap-2 border border-eb-purple/30"
          >
            <div className="w-2 h-2 rounded-full bg-eb-lime animate-pulse" />
            <span className="text-white text-sm font-bold">222k+ enrolled students</span>
          </motion.div>

          {/* AI Badge */}
          <motion.div
             animate={{ y: [0, 10, 0] }}
             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 -right-6 glass-card p-4 rounded-2xl border border-eb-purple/30"
          >
            <div className="bg-eb-purple p-2 rounded-lg mb-2">
                <CheckCircle className="text-white w-5 h-5" />
            </div>
            <span className="text-white text-xs font-bold block">100% AI Course</span>
          </motion.div>
        </motion.div>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="text-eb-lime text-xs font-bold tracking-widest uppercase mb-4 block">
            ABOUT ELOYBRAIN
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            AI-Powered Learning for <br /> the Next Generation.
          </h2>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            Our platform leverages advanced AI to personalize your learning path.
            We provide interactive, day-wise structured lessons that ensure you 
            grasp complex AI concepts with ease.
          </p>
          
          <div className="space-y-4 mb-10">
            {[
              "Personalized AI learning paths",
              "Interactive quizzes and progress tracking",
              "Industry-recognized certificates",
              "One-on-one AI mentoring sessions"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-eb-lime/10 border border-eb-lime/20 flex items-center justify-center">
                  <CheckCircle className="text-eb-lime w-3 h-3" />
                </div>
                <span className="text-slate-300 font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <Button variant="primary" size="lg" className="rounded-full px-8">
            LEARN MORE
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
