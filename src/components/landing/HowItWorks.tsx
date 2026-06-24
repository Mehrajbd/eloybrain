"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";

export default function HowItWorks() {
  return (
    <section className="py-24 px-4 bg-eb-dark overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Image */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="relative order-2 lg:order-1"
        >
          <div className="relative rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl shadow-eb-purple/10">
            <Image
              src="/images/programs-woman.png"
              alt="Our Programs"
              width={600}
              height={600}
              className="w-full h-auto object-cover"
            />
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-eb-lime/10 blur-3xl rounded-full" />
        </motion.div>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="order-1 lg:order-2"
        >
          <span className="text-eb-lime text-xs font-bold tracking-widest uppercase mb-4 block">
            WHY CHOOSE US
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Our Programs Are the <br /> Best Choice for Learning
          </h2>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            We don&apos;t just provide content; we provide an experience. Our programs are
            meticulously crafted by industry experts to ensure you gain practical, 
            marketable skills that setting you apart in the AI revolution.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {[
              "Industry Expert Instructors",
              "Hands-on AI Projects",
              "Vibrant Community",
              "Job Placement Support",
              "Flexible Learning Schedule",
              "Practical AI Tools & Labs"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-eb-lime flex items-center justify-center shrink-0">
                  <Check className="text-black w-3 h-3" />
                </div>
                <span className="text-slate-300 font-medium text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <Button variant="primary" size="lg" className="rounded-full px-8">
            DISCOVER PROGRAMS
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
