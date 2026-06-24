"use client";

import { motion } from "framer-motion";
import { Flame, TrendingUp, Calendar } from "lucide-react";
import { mockProgress } from "@/lib/mockData";

export default function StreakCounter() {
  const { streak, longestStreak } = mockProgress;

  return (
    <div className="bg-gradient-to-br from-amber-900/30 to-eb-800 border border-amber-500/20 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Flame className="w-5 h-5 text-amber-400" />
        <h3 className="text-lg font-bold text-white">Streak</h3>
      </div>

      {/* Big streak number */}
      <div className="flex items-end gap-3 mb-5">
        <motion.span
          className="text-6xl font-black text-amber-300 leading-none"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
        >
          {streak}
        </motion.span>
        <div className="mb-2">
          <p className="text-amber-400 font-semibold text-lg">🔥</p>
          <p className="text-slate-400 text-sm">consecutive days</p>
        </div>
      </div>

      {/* Streak bar visualization */}
      <div className="flex gap-1 mb-5">
        {Array.from({ length: 14 }, (_, i) => (
          <div
            key={i}
            className={`flex-1 h-6 rounded-sm ${
              i < streak
                ? i < streak - 1
                  ? "bg-amber-500"
                  : "bg-amber-400 animate-pulse-slow"
                : "bg-eb-700"
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-eb-750/50 rounded-xl p-3 text-center border border-eb-600/20">
          <TrendingUp className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
          <p className="text-white font-bold">{longestStreak}</p>
          <p className="text-xs text-slate-500">Best streak</p>
        </div>
        <div className="bg-eb-750/50 rounded-xl p-3 text-center border border-eb-600/20">
          <Calendar className="w-4 h-4 text-blue-400 mx-auto mb-1" />
          <p className="text-white font-bold">{mockProgress.completedDays.length}</p>
          <p className="text-xs text-slate-500">Days done</p>
        </div>
      </div>
    </div>
  );
}
