"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Brain, Clock, ArrowRight, Flame, BookOpen } from "lucide-react";
import { mockLesson, mockProgress } from "@/lib/mockData";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";

export default function TodayCard() {
  const { currentDay } = mockProgress;
  const lesson = mockLesson;

  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden border border-blue-500/20 shadow-xl shadow-blue-500/10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-eb-800 to-cyan-900/20" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <div className="relative z-10 p-6 lg:p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-blue-300 bg-blue-500/20 px-2.5 py-1 rounded-lg border border-blue-500/20">
                DAY {currentDay} OF 30
              </span>
              <span className="flex items-center gap-1 text-xs text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                <Flame className="w-3 h-3 text-amber-400" />
                {mockProgress.streak}-day streak
              </span>
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-white leading-snug">
              {lesson.title}
            </h2>
            <p className="text-slate-400 mt-1.5">{lesson.subtitle}</p>
          </div>

          <div className="hidden lg:flex w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 items-center justify-center shadow-lg shadow-blue-500/30 flex-shrink-0">
            <Brain className="w-7 h-7 text-white" />
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-slate-400">Program progress</span>
            <span className="text-blue-300 font-semibold">{mockProgress.completionPercentage}%</span>
          </div>
          <ProgressBar value={mockProgress.completionPercentage} size="md" />
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Est. Time", value: `${lesson.estimatedMinutes} min`, icon: Clock, color: "text-sky-400" },
            { label: "Steps", value: `${lesson.steps.length} steps`, icon: BookOpen, color: "text-purple-400" },
            { label: "Quiz", value: "5 questions", icon: Brain, color: "text-emerald-400" },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-eb-750/50 rounded-xl p-3 text-center border border-eb-600/20">
              <Icon className={`w-4 h-4 ${color} mx-auto mb-1`} />
              <p className="text-white font-semibold text-sm">{value}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link href={`/learn/${currentDay}`} className="flex-1">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Begin Today&apos;s Lesson
            </Button>
          </Link>
          <Link href="/progress">
            <Button variant="secondary" size="lg">
              View Progress
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
