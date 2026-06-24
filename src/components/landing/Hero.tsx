"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, User, BookOpen, Star } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pt-32 pb-16 px-4">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-radial-glow pointer-events-none z-0" />
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-eb-purple/20 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto w-full text-center">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 md:mb-8 leading-[1.2] md:leading-[1.1] tracking-tight"
        >
          Innovate, Educate, <br className="hidden sm:block" />
          <span className="gradient-text">Elevate with AI</span>
        </motion.h1>


        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-16"
        >
          <Link href="/auth/signup">
            <Button variant="primary" size="xl" className="rounded-full px-10">
              GET STARTED
            </Button>
          </Link>
        </motion.div>

        {/* Image Container with Floating Cards */}
        <div className="relative mt-8 max-w-4xl mx-auto">
          {/* Main Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative z-10 rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-eb-dark via-transparent to-transparent z-20" />
            <Image
              src="/images/hero-man.png"
              alt="AI Expert"
              width={800}
              height={800}
              className="w-full h-auto object-cover"
              priority
            />
          </motion.div>
          {/* Floating Card 3: Free AI Ebook */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="absolute bottom-[10%] -right-0 md:-right-10 z-30 glass-card py-3 px-5 rounded-2xl flex items-center gap-3 transition-transform hover:scale-105"
          >
             <div className="w-8 h-8 rounded-full bg-eb-purple/20 flex items-center justify-center">
              <Star className="text-eb-purple w-4 h-4 fill-eb-purple" />
            </div>
            <span className="text-white font-semibold text-sm">Free AI Ebook For You</span>
            <div className="w-6 h-6 rounded-full bg-eb-purple flex items-center justify-center">
              <ArrowRight className="text-white w-4 h-4" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
