// SSR: Progress tracking page — server renders progress data
import DashboardLayout from "@/components/layout/DashboardLayout";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import { mockProgress, mockActivity, mockDayTimeline } from "@/lib/mockData";
import { TrendingUp, Flame, CalendarDays, CheckCircle2, Clock, Trophy } from "lucide-react";
import { formatDate, timeAgo } from "@/lib/utils";
import Image from "next/image";
import { Lock } from "lucide-react";

export const metadata = { title: "Progress" };

export default function ProgressPage() {
  const p = mockProgress;

  // Build a simple 2-week streak calendar
  const today = new Date();
  const streakDays = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (13 - i));
    return {
      date: d,
      label: d.toLocaleDateString("en", { weekday: "short" }).charAt(0),
      active: i >= 14 - p.streak,
    };
  });

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto p-6 lg:p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Progress Tracker</h1>
          <p className="text-slate-400 text-sm">AI Fundamentals in 30 Days — your full learning journey</p>
        </div>

        {/* Overview stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: CalendarDays, label: "Days Completed", value: p.completedDays.length, total: 30, color: "text-blue-400", bg: "bg-blue-500/10" },
            { icon: Flame, label: "Current Streak", value: `${p.streak}🔥`, color: "text-amber-400", bg: "bg-amber-500/10" },
            { icon: Trophy, label: "Best Streak", value: `${p.longestStreak} days`, color: "text-yellow-400", bg: "bg-yellow-500/10" },
            { icon: TrendingUp, label: "Completion", value: `${p.completionPercentage}%`, color: "text-emerald-400", bg: "bg-emerald-500/10" },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <div key={label} className={`${bg} border border-eb-600/20 rounded-2xl p-5`}>
              <Icon className={`w-5 h-5 ${color} mb-3`} />
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-sm text-slate-400 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Overall progress */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-white">Overall Completion</h2>
            <Badge variant="blue">{p.completionPercentage}% done</Badge>
          </div>
          <ProgressBar value={p.completionPercentage} size="lg" />
          <div className="flex justify-between text-xs text-slate-500 mt-2">
            <span>Enrolled {formatDate(p.enrolledAt)}</span>
            <span>{30 - p.completedDays.length} days remaining</span>
          </div>
        </div>

        {/* Streak calendar */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Flame className="w-5 h-5 text-amber-400" />
            <h2 className="font-bold text-white">Streak Calendar (Last 14 Days)</h2>
          </div>
          <div className="flex items-end gap-2">
            {streakDays.map(({ label, active }, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
                <div className={`w-full rounded-lg transition-all ${active ? "bg-amber-500 h-10" : "bg-eb-700 h-6"}`} />
                <span className="text-xs text-slate-500">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Day-wise completed log */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <h2 className="font-bold text-white">Completed Days</h2>
          </div>
          <div className="space-y-3">
            {mockDayTimeline
              .filter((d) => d.status === "completed")
              .map((d: any) => (
                <div key={d.day} className="flex items-center justify-between p-3 bg-emerald-500/5 border border-emerald-500/15 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center overflow-hidden">
                      {d.logo ? (
                        <Image src={d.logo} alt={d.title} width={24} height={24} className="opacity-80" />
                      ) : (
                        <span className="text-sm font-bold text-emerald-300">{d.day}</span>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white line-clamp-1">{d.title}</p>
                      <p className="text-xs text-slate-500">Day {d.day} — Completed</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                </div>
              ))}
          </div>
        </div>

        {/* Quiz attempts log */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Clock className="w-5 h-5 text-purple-400" />
            <h2 className="font-bold text-white">Quiz Attempts</h2>
          </div>
          <div className="space-y-3">
            {p.quizAttempts.map((attempt) => (
              <div key={attempt.id} className="flex items-center justify-between p-3 bg-eb-750/40 border border-eb-600/20 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-white">Quiz #{attempt.quizId.split("_")[1]}</p>
                  <p className="text-xs text-slate-500">{timeAgo(attempt.attemptedAt)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-white">{attempt.score}%</span>
                  <Badge variant={attempt.passed ? "green" : "red"} dot>
                    {attempt.passed ? "Passed" : "Failed"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Full Curriculum Overview */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <CalendarDays className="w-5 h-5 text-eb-lime" />
            <h2 className="font-bold text-white">Program Curriculum (30 Days)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {mockDayTimeline.map((d: any) => (
              <div 
                key={d.day} 
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                  d.status === 'locked' 
                    ? 'bg-eb-750/20 border-white/5 opacity-50' 
                    : d.status === 'current'
                    ? 'bg-eb-lime/5 border-eb-lime/30 ring-1 ring-eb-lime/20'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                   d.status === 'locked' ? 'bg-white/5' : 'bg-white/10'
                }`}>
                  {d.logo ? (
                    <Image src={d.logo} alt={d.title} width={28} height={28} className={d.status === 'locked' ? 'grayscale opacity-30' : ''} />
                  ) : (
                    <span className="text-sm font-bold text-slate-500">{d.day}</span>
                  )}
                  {d.status === 'locked' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px] rounded-xl">
                      <Lock className="w-3 h-3 text-slate-400" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-bold text-eb-lime uppercase tracking-wider">Day {d.day}</span>
                    {d.status === 'completed' && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                    {d.status === 'current' && <Badge variant="blue" className="text-[8px] py-0 px-1.5">Current</Badge>}
                  </div>
                  <p className="text-sm font-bold text-white truncate">{d.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
