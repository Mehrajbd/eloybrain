"use client";

import { motion } from "framer-motion";

const tools = [
  "OpenAI", "Gemini", "Anthropic", "Midjourney", "Notion AI", "Jasper", "Zapier"
];

export default function Partners() {
  return (
    <section className="py-12 bg-white/5 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-eb-lime/40 text-xs font-bold uppercase tracking-[0.3em] mb-8">Tools You&apos;ll Master</p>
        <motion.div 
          className="flex items-center justify-around gap-12 flex-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {tools.map((tool, i) => (
            <motion.div
              key={tool}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-2xl font-black text-white/20 tracking-tighter hover:text-eb-lime transition-colors cursor-default uppercase"
            >
              {tool}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
