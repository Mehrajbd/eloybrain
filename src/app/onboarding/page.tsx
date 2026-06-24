"use client";
// CSR: Onboarding — multi-step goal/level/time selection

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, ArrowRight, ArrowLeft, Check, Clock } from "lucide-react";
import Button from "@/components/ui/Button";
import { LEARNING_GOALS, SKILL_LEVELS, TIME_COMMITMENTS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";

type Step = "goal" | "level" | "time" | "result";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("goal");
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");
  const [minutes, setMinutes] = useState(15);
  const [loading, setLoading] = useState(false);

  const steps: Step[] = ["goal", "level", "time", "result"];
  const stepIndex = steps.indexOf(step);
  const stepLabels = ["Choose Goal", "Skill Level", "Daily Time", "Your Program"];

  const handleFinish = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    router.push("/dashboard");
  };

  const selectedGoal = LEARNING_GOALS.find((g) => g.id === goal);
  const selectedLevel = SKILL_LEVELS.find((l) => l.id === level);

  return (
    <div className="min-h-screen bg-eb-900 flex flex-col">
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-eb-700/30">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold text-white">Eloy<span className="gradient-text">Brain</span></span>
        </Link>

        {/* Progress */}
        <div className="flex items-center gap-2">
          {stepLabels.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-all",
                i < stepIndex ? "bg-blue-600 border-blue-600 text-white" :
                i === stepIndex ? "bg-blue-500/20 border-blue-500/50 text-blue-300" :
                "bg-eb-750 border-eb-600/30 text-slate-600"
              )}>
                {i < stepIndex ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </div>
              {i < stepLabels.length - 1 && (
                <div className={cn("w-8 h-px", i < stepIndex ? "bg-blue-500/50" : "bg-eb-600/30")} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {/* Step 1: Goal */}
            {step === "goal" && (
              <motion.div key="goal" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <h2 className="text-3xl font-bold text-white mb-2 text-center">What&apos;s your learning goal?</h2>
                <p className="text-slate-400 text-center mb-8">Pick your main focus — we&apos;ll build a day-wise program around it.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {LEARNING_GOALS.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => setGoal(g.id)}
                      className={cn(
                        "p-5 rounded-2xl border text-left transition-all duration-200 group",
                        goal === g.id
                          ? `${g.bgColor} ${g.borderColor} ring-2 ring-offset-2 ring-offset-eb-900 ring-blue-500/30`
                          : "bg-eb-800/50 border-eb-600/20 hover:border-eb-500/40"
                      )}
                    >
                      <span className="text-3xl mb-3 block">{g.icon}</span>
                      <h3 className="font-bold text-white mb-1">{g.label}</h3>
                      <p className="text-xs text-slate-400">{g.description}</p>
                      {goal === g.id && (
                        <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-blue-300">
                          <Check className="w-3 h-3" /> Selected
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                <div className="flex justify-end mt-8">
                  <Button variant="primary" size="lg" disabled={!goal} onClick={() => setStep("level")} iconRight={<ArrowRight className="w-4 h-4" />}>
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Skill Level */}
            {step === "level" && (
              <motion.div key="level" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <h2 className="text-3xl font-bold text-white mb-2 text-center">What&apos;s your current level?</h2>
                <p className="text-slate-400 text-center mb-8">This helps us tailor the program depth and pace for you.</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto">
                  {SKILL_LEVELS.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => setLevel(l.id)}
                      className={cn(
                        "p-6 rounded-2xl border text-center transition-all duration-200",
                        level === l.id
                          ? "bg-blue-500/15 border-blue-500/40 ring-2 ring-offset-2 ring-offset-eb-900 ring-blue-500/20"
                          : "bg-eb-800/50 border-eb-600/20 hover:border-eb-500/40"
                      )}
                    >
                      <span className="text-3xl mb-3 block">{l.icon}</span>
                      <h3 className="font-bold text-white mb-1">{l.label}</h3>
                      <p className="text-xs text-slate-400">{l.description}</p>
                    </button>
                  ))}
                </div>
                <div className="flex justify-between mt-8">
                  <Button variant="ghost" size="lg" onClick={() => setStep("goal")} icon={<ArrowLeft className="w-4 h-4" />}>Back</Button>
                  <Button variant="primary" size="lg" disabled={!level} onClick={() => setStep("time")} iconRight={<ArrowRight className="w-4 h-4" />}>Continue</Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Daily Time */}
            {step === "time" && (
              <motion.div key="time" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <h2 className="text-3xl font-bold text-white mb-2 text-center">How many minutes per day?</h2>
                <p className="text-slate-400 text-center mb-8">Our lessons are designed to fit your schedule — even 10 min/day works.</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-w-md mx-auto">
                  {TIME_COMMITMENTS.map((mins) => (
                    <button
                      key={mins}
                      onClick={() => setMinutes(mins)}
                      className={cn(
                        "flex flex-col items-center justify-center h-20 rounded-2xl border font-bold transition-all duration-200",
                        minutes === mins
                          ? "bg-blue-500/15 border-blue-500/40 text-blue-300"
                          : "bg-eb-800/50 border-eb-600/20 text-slate-300 hover:border-eb-500/40"
                      )}
                    >
                      <Clock className="w-4 h-4 mb-1 opacity-60" />
                      <span className="text-lg">{mins}</span>
                      <span className="text-xs opacity-60">min</span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-between mt-8">
                  <Button variant="ghost" size="lg" onClick={() => setStep("level")} icon={<ArrowLeft className="w-4 h-4" />}>Back</Button>
                  <Button variant="primary" size="lg" onClick={() => setStep("result")} iconRight={<ArrowRight className="w-4 h-4" />}>See My Program</Button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Result */}
            {step === "result" && (
              <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/40">
                  <span className="text-4xl">{selectedGoal?.icon}</span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Your Program is Ready!</h2>
                <p className="text-slate-400 mb-8">Based on your answers, we&apos;ve mapped you to:</p>

                <div className="bg-eb-800/60 border border-eb-600/20 rounded-2xl p-6 mb-8 text-left max-w-sm mx-auto">
                  {[
                    { label: "Goal", value: selectedGoal?.label },
                    { label: "Level", value: selectedLevel?.label },
                    { label: "Daily commitment", value: `${minutes} min/day` },
                    { label: "Program", value: `${selectedGoal?.label} — 30-Day Track` },
                    { label: "Start date", value: "Today 🚀" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between py-2.5 border-b border-eb-700/40 last:border-0 text-sm">
                      <span className="text-slate-400">{label}</span>
                      <span className="font-semibold text-white">{value}</span>
                    </div>
                  ))}
                </div>

                <Button variant="primary" size="xl" loading={loading} onClick={handleFinish} iconRight={<ArrowRight className="w-5 h-5" />}>
                  Go to Day 1
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
