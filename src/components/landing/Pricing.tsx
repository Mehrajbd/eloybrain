"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";

const plans = [
  {
    name: "AI Starter",
    price: "$29",
    period: "/month",
    features: ["Access to basic AI labs", "Monthly AI newsletter", "Community support"],
    recommended: false,
  },
  {
    name: "AI Scholar",
    price: "$59",
    period: "/month",
    features: ["All Starter features", "Access to 50+ courses", "Weekly AI webinars", "Certificate of completion"],
    recommended: false,
  },
  {
    name: "AI Innovator",
    price: "$99",
    period: "/month",
    features: ["All Scholar features", "Unlimited course access", "One-on-one AI mentoring", "Priority support"],
    recommended: true,
  },
  {
    name: "AI Academy",
    price: "$599",
    period: "/year",
    features: ["Full Academy access", "Lifetime updates", "Exclusive AI events", "VIP networking"],
    recommended: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4 bg-eb-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
           <span className="text-eb-lime text-xs font-bold tracking-widest uppercase mb-4 block">
            PRICING PLAN
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Unlock the Power of AI With <br /> Our Exclusive Membership
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-[2rem] border transition-all duration-500 hover:scale-105 ${
                plan.recommended 
                ? "bg-eb-lime text-black border-eb-lime shadow-2xl shadow-eb-lime/20" 
                : "bg-white/5 text-white border-white/10"
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-eb-purple text-white text-[10px] font-black py-1 px-4 rounded-full uppercase">
                  Best Value
                </div>
              )}
              <h3 className={`text-xl font-bold mb-4 ${plan.recommended ? "text-black" : "text-white"}`}>
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black">{plan.price}</span>
                <span className={`text-sm ${plan.recommended ? "text-black/60" : "text-slate-400"}`}>
                  {plan.period}
                </span>
              </div>
              
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm">
                    <Check className={`w-4 h-4 ${plan.recommended ? "text-black" : "text-eb-lime"}`} />
                    <span className={plan.recommended ? "font-medium" : "text-slate-400"}>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.recommended ? "secondary" : "outline"} 
                className={`w-full rounded-full ${plan.recommended ? "bg-black text-white hover:bg-black/80" : ""}`}
              >
                GET STARTED
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
