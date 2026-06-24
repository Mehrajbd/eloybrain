// SSR: Dashboard — server component fetches progress data
import DashboardLayout from "@/components/layout/DashboardLayout";
import TodayCard from "@/components/dashboard/TodayCard";
import DayTimeline from "@/components/dashboard/DayTimeline";
import StreakCounter from "@/components/dashboard/StreakCounter";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import { mockProgress, mockUser } from "@/lib/mockData";
import { TrendingUp, BookOpen, Award, CalendarDays } from "lucide-react";

export const metadata = { title: "Dashboard" };

// In production: fetch from DB using session user
async function getProgress() {
  return mockProgress;
}

export default async function DashboardPage() {
  const progress = await getProgress();

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 space-y-6 max-w-7xl">
        {/* Welcome */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Good morning, {mockUser.name.split(" ")[0]} 👋
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Day {progress.currentDay} of 30 — AI Fundamentals. Keep your streak alive!
            </p>
          </div>
          <Badge variant="amber" size="md">🔥 {progress.streak}-day streak</Badge>
        </div>

        {/* Today's lesson card */}
        <TodayCard />

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: CalendarDays,
              label: "Days Completed",
              value: progress.completedDays.length,
              sub: "of 30 days",
              color: "text-blue-400",
              bg: "bg-blue-500/10",
            },
            {
              icon: TrendingUp,
              label: "Overall Progress",
              value: `${progress.completionPercentage}%`,
              sub: "completed",
              color: "text-emerald-400",
              bg: "bg-emerald-500/10",
            },
            {
              icon: BookOpen,
              label: "Quiz Score Avg",
              value: "90%",
              sub: "2 quizzes passed",
              color: "text-purple-400",
              bg: "bg-purple-500/10",
            },
            {
              icon: Award,
              label: "Days to Certificate",
              value: 30 - progress.completedDays.length,
              sub: "days remaining",
              color: "text-amber-400",
              bg: "bg-amber-500/10",
            },
          ].map(({ icon: Icon, label, value, sub, color, bg }) => (
            <div
              key={label}
              className={`${bg} border border-eb-600/20 rounded-2xl p-5`}
            >
              <Icon className={`w-5 h-5 ${color} mb-3`} />
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-sm font-medium text-white mt-0.5">{label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{sub}</p>
            </div>
          ))}
        </div>

        {/* Progress bar wide */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-white">AI Fundamentals in 30 Days</h3>
            <span className="text-sm text-blue-300 font-semibold">{progress.completionPercentage}%</span>
          </div>
          <ProgressBar value={progress.completionPercentage} size="lg" showLabel={false} />
          <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
            <span>Day 1</span>
            <span>{progress.completedDays.length} / 30 days completed</span>
            <span>Day 30</span>
          </div>
        </div>

        {/* Bottom grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <DayTimeline />
          </div>
          <div className="space-y-6">
            <StreakCounter />
            <ActivityFeed />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
