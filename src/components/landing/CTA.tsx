"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="relative rounded-[3rem] overflow-hidden p-12 md:p-24 text-center bg-purple-gradient text-white"
        >
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-[30deg] translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-black/10 blur-[100px] rounded-full" />

            <div className="relative z-10">
                <span className="text-eb-lime text-xs font-bold tracking-widest uppercase mb-6 block">
                    GET STARTED NOW
                </span>
                <h2 className="text-4xl md:text-7xl font-bold mb-8 leading-tight">
                    The World Runs on AI – <br /> Are You Ready?
                </h2>
                <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
                    Join thousands of students who are already shaping the future. 
                    Start your AI journey with EloyBrain today and unlock your potential.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/auth/signup">
                        <Button variant="primary" size="xl" className="rounded-full px-10">
                            GET STARTED NOW
                        </Button>
                    </Link>
                    <Link href="/how-it-works">
                        <Button variant="outline" size="xl" className="rounded-full px-10 border-white text-white hover:bg-white hover:text-black">
                            WATCH DEMO
                        </Button>
                    </Link>
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
}
