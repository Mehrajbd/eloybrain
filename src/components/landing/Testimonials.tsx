"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Button from "@/components/ui/Button";

const reviews = [
  {
    name: "John D.",
    role: "AI Researcher",
    content: "The day-wise structure of EloyBrain is a game-changer. I've never felt so consistently engaged with online learning.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John"
  },
  {
    name: "Sarah M.",
    role: "Project Manager",
    content: "The practical labs and expert mentoring sessions helped me transition into an AI-focused role within months.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-4 bg-eb-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-xl"
            >
                <span className="text-eb-lime text-xs font-bold tracking-widest uppercase mb-4 block">
                    OUR TESTIMONIALS
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    Here&apos;s What <br /> Our Users Say
                </h2>
                <Button variant="primary" size="lg" className="rounded-full">
                    VIEW ALL REVIEWS
                </Button>
            </motion.div>

            <div className="flex gap-4">
                {reviews.map((review, i) => (
                    <motion.div
                        key={review.name}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2 }}
                        className="glass-card p-6 rounded-[2rem] border border-white/5 relative max-w-sm"
                    >
                         <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-eb-lime flex items-center justify-center">
                            <Quote className="text-black w-4 h-4 fill-black" />
                        </div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-eb-lime/30">
                                <Image src={review.avatar} alt={review.name} fill />
                            </div>
                            <div>
                                <h4 className="text-white font-bold">{review.name}</h4>
                                <p className="text-slate-500 text-xs">{review.role}</p>
                            </div>
                        </div>
                        <p className="text-slate-300 text-sm italic mb-6 leading-relaxed">
                            &quot;{review.content}&quot;
                        </p>
                        <div className="flex gap-1 text-eb-lime">
                            {[...Array(review.rating)].map((_, j) => (
                                <Star key={j} className="w-3 h-3 fill-eb-lime" />
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
