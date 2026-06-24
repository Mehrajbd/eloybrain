"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Lock, BookOpen, ChevronRight } from "lucide-react";
import { mockDayTimeline } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export default function DayTimeline() {
  const days = mockDayTimeline;

  return (
    <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-bold text-white">Day Timeline</h3>
        <span className="text-xs text-slate-400">30 day program</span>
      </div>

      {/* Scrollable timeline */}
      <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
        {days.map((day, i) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
          >
            {day.status === "locked" ? (
              <div
                className={cn(
                  "flex-shrink-0 w-12 h-14 rounded-xl flex flex-col items-center justify-center gap-1 border transition-all",
                  "bg-eb-750/30 border-eb-600/20 opacity-40 cursor-not-allowed"
                )}
                title={`Day ${day.day} — Locked`}
              >
                <Lock className="w-3.5 h-3.5 text-slate-600" />
                <span className="text-xs text-slate-600 font-medium">{day.day}</span>
              </div>
            ) : day.status === "completed" ? (
              <Link href={`/learn/${day.day}`}>
                <div
                  className={cn(
                    "flex-shrink-0 w-12 h-14 rounded-xl flex flex-col items-center justify-center gap-1 border transition-all cursor-pointer",
                    "bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-400/50"
                  )}
                  title={`Day ${day.day} — ${day.title}`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-xs text-emerald-300 font-semibold">{day.day}</span>
                </div>
              </Link>
            ) : (
              <Link href={`/learn/${day.day}`}>
                <div
                  className={cn(
                    "flex-shrink-0 w-12 h-14 rounded-xl flex flex-col items-center justify-center gap-1 border transition-all cursor-pointer ring-2",
                    "bg-blue-500/20 border-blue-500/40 ring-blue-500/30 hover:bg-blue-500/30"
                  )}
                  title={`Day ${day.day} — ${day.title} (Current)`}
                >
                  <BookOpen className="w-3.5 h-3.5 text-blue-300" />
                  <span className="text-xs text-blue-300 font-bold">{day.day}</span>
                </div>
              </Link>
            )}
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mt-4 pt-4 border-t border-eb-600/20 text-xs text-slate-400">
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          Completed ({days.filter((d) => d.status === "completed").length})
        </div>
        <div className="flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-blue-400" />
          Current
        </div>
        <div className="flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-slate-600" />
          Locked ({days.filter((d) => d.status === "locked").length})
        </div>
      </div>
    </div>
  );
}
