"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Star } from "lucide-react";
import Button from "@/components/ui/Button";

const courses = [
  {
    title: "30 Days of AI Masterclass: Tools & Trends",
    image: "/images/ai-main.png",
    duration: "30 Days",
    rating: 5.0,
    level: "Beginner to Pro"
  },
  {
    title: "Machine Learning For Developers",
    image: "/images/ai-1.png",
    duration: "6 weeks",
    rating: 4.9,
    level: "Intermediate"
  },
  {
    title: "AI For Research and Data Analysis",
    image: "/images/ai-2.png",
    duration: "5 weeks",
    rating: 4.7,
    level: "Advanced"
  },
  {
    title: "Future Trends in AI Content Creation",
    image: "/images/learning-ai.png",
    duration: "3 weeks",
    rating: 4.9,
    level: "Beginner"
  }
];

export default function LearningTracks() {
  return (
    <section className="py-24 px-4 bg-eb-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
           <span className="text-eb-lime text-xs font-bold tracking-widest uppercase mb-4 block">
            COURSE CATALOG
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Discover the Transformative <br /> Power of AI in Education
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass-card rounded-[2rem] overflow-hidden border border-white/5 hover:border-eb-lime/20 transition-all duration-500"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-eb-purple text-white text-[10px] font-bold py-1 px-3 rounded-full uppercase">
                  {course.level}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-eb-lime" /> {course.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Star className="w-3 h-3 text-eb-lime fill-eb-lime" /> {course.rating}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-6 group-hover:text-eb-lime transition-colors">
                  {course.title}
                </h3>
                <Button variant="ghost" className="p-0 text-eb-lime hover:bg-transparent flex items-center gap-2 group/btn">
                  KNOW MORE <div className="w-6 h-6 rounded-full bg-eb-lime/10 flex items-center justify-center group-hover/btn:bg-eb-lime transition-colors">
                    <span className="text-eb-lime group-hover/btn:text-black">→</span>
                  </div>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
