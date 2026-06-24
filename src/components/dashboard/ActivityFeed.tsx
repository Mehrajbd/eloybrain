"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Flame,
  BookOpen,
  Trophy,
} from "lucide-react";
import { mockActivity } from "@/lib/mockData";
import { timeAgo } from "@/lib/utils";
import type { ActivityItem } from "@/types";

const iconMap: Record<ActivityItem["type"], React.ReactNode> = {
  lesson_completed: <BookOpen className="w-4 h-4 text-blue-400" />,
  quiz_passed: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
  quiz_failed: <XCircle className="w-4 h-4 text-red-400" />,
  streak_milestone: <Flame className="w-4 h-4 text-amber-400" />,
};

const bgMap: Record<ActivityItem["type"], string> = {
  lesson_completed: "bg-blue-500/10 border-blue-500/20",
  quiz_passed: "bg-emerald-500/10 border-emerald-500/20",
  quiz_failed: "bg-red-500/10 border-red-500/20",
  streak_milestone: "bg-amber-500/10 border-amber-500/20",
};

export default function ActivityFeed() {
  return (
    <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-5">
        <Trophy className="w-5 h-5 text-yellow-400" />
        <h3 className="text-lg font-bold text-white">Recent Activity</h3>
      </div>

      <div className="space-y-3">
        {mockActivity.map((item, i) => (
          <motion.div
            key={item.id}
            className={`flex items-start gap-3 p-3 rounded-xl border ${bgMap[item.type]}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <div className="mt-0.5 flex-shrink-0">{iconMap[item.type]}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white">{item.title}</p>
              <p className="text-xs text-slate-400 mt-0.5 truncate">{item.description}</p>
            </div>
            <div className="flex-shrink-0 text-right">
              {item.score !== undefined && (
                <p className="text-xs font-bold text-emerald-300">{item.score}%</p>
              )}
              <p className="text-xs text-slate-500">{timeAgo(item.date)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
