"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Trophy } from "lucide-react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface QuizResultProps {
  score: number;
  total: number;
  passed: boolean;
  dayNumber: number;
  onRetry: () => void;
}

export default function QuizResult({ score, total, passed, dayNumber, onRetry }: QuizResultProps) {
  const percentage = Math.round((score / total) * 100);

  return (
    <motion.div
      className="text-center py-8"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring" }}
    >
      {/* Result icon */}
      <div
        className={cn(
          "w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl",
          passed
            ? "bg-gradient-to-br from-emerald-500 to-teal-500 shadow-emerald-500/40"
            : "bg-gradient-to-br from-red-500 to-rose-500 shadow-red-500/40"
        )}
      >
        {passed ? (
          <Trophy className="w-12 h-12 text-white" />
        ) : (
          <XCircle className="w-12 h-12 text-white" />
        )}
      </div>

      {/* Status */}
      <div
        className={cn(
          "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 border",
          passed
            ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
            : "bg-red-500/15 text-red-300 border-red-500/30"
        )}
      >
        {passed ? (
          <><CheckCircle2 className="w-4 h-4" /> Quiz Passed!</>
        ) : (
          <><XCircle className="w-4 h-4" /> Quiz Failed</>
        )}
      </div>

      <h2 className="text-3xl font-bold text-white mb-2">
        {percentage}%
      </h2>
      <p className="text-slate-400 mb-1">
        {score} out of {total} questions correct
      </p>
      <p className="text-sm text-slate-500 mb-8">
        {passed
          ? `🎉 Day ${dayNumber + 1} is now unlocked!`
          : `You need 70% to pass. Try again!`}
      </p>

      {/* Score breakdown */}
      <div className="bg-eb-750/40 border border-eb-600/20 rounded-2xl p-5 mb-8 text-left max-w-sm mx-auto">
        <div className="space-y-3">
          {[
            { label: "Correct Answers", value: score, color: "text-emerald-400" },
            { label: "Incorrect Answers", value: total - score, color: "text-red-400" },
            { label: "Score", value: `${percentage}%`, color: passed ? "text-emerald-400" : "text-red-400" },
            { label: "Passing Score", value: "70%", color: "text-slate-300" },
          ].map(({ label, value, color }) => (
            <div key={label} className="flex justify-between text-sm">
              <span className="text-slate-400">{label}</span>
              <span className={`font-bold ${color}`}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        {passed ? (
          <>
            <Link href={`/learn/${dayNumber + 1}`}>
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Go to Day {dayNumber + 1}
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="secondary" size="lg">
                Back to Dashboard
              </Button>
            </Link>
          </>
        ) : (
          <>
            <Button
              variant="primary"
              size="lg"
              icon={<RotateCcw className="w-4 h-4" />}
              onClick={onRetry}
            >
              Retry Quiz
            </Button>
            <Link href={`/learn/${dayNumber}`}>
              <Button variant="secondary" size="lg">
                Review Lesson
              </Button>
            </Link>
          </>
        )}
      </div>
    </motion.div>
  );
}
