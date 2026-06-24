"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "What is EloyBrain AI Academy?",
    answer: "EloyBrain AI Academy is a premier learning platform providing comprehensive courses on artificial intelligence, from machine learning basics to advanced deployment strategies."
  },
  {
    question: "How do the day-wise programs work?",
    answer: "Our programs are structured into daily micro-lessons. Each day you unlock a new topic and a quiz to test your knowledge before moving forward."
  },
  {
    question: "Is there a certificate after completion?",
    answer: "Yes, every course completion includes a verifiable digital certificate that you can share on your professional profiles."
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Absolutely. You have full control over your membership and can cancel or upgrade at any point from your dashboard."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-4 bg-eb-dark">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
            >
                <div className="relative rounded-[2rem] overflow-hidden border border-white/5 h-[600px]">
                    <Image 
                        src="/images/ai-main.png" 
                        alt="FAQ Section Image" 
                        fill 
                        className="object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-eb-dark to-transparent" />
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Frequently Asked <br /> Questions
                        </h2>
                        <p className="text-slate-400 text-lg">
                            We&apos;ve answered the most common questions to help you get started with your AI journey.
                        </p>
                    </div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-4 pt-10"
            >
                {faqs.map((faq, i) => (
                    <div key={i} className="group glass-card rounded-2xl border border-white/5 hover:border-eb-lime/20 transition-all duration-300">
                        <button className="w-full flex items-center justify-between p-6 text-left">
                            <span className="text-white font-bold">{faq.question}</span>
                            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-eb-lime transition-colors">
                                <Plus className="text-white group-hover:text-black w-4 h-4" />
                            </div>
                        </button>
                        <div className="px-6 pb-6 hidden group-focus-within:block">
                            <p className="text-slate-400 text-sm leading-relaxed">
                                {faq.answer}
                            </p>
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
      </div>
    </section>
  );
}
