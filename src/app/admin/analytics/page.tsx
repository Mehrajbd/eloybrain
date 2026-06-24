// SSR: Admin analytics dashboard
import AdminLayout from "@/components/layout/AdminLayout";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import { mockAdminStats } from "@/lib/mockData";
import { TrendingUp, Users, BarChart3, Award, Activity, Zap } from "lucide-react";

export const metadata = { title: "Analytics" };

const weeklyData = [
  { day: "Mon", signups: 145, completions: 28 },
  { day: "Tue", signups: 182, completions: 35 },
  { day: "Wed", signups: 164, completions: 42 },
  { day: "Thu", signups: 203, completions: 31 },
  { day: "Fri", signups: 178, completions: 56 },
  { day: "Sat", signups: 122, completions: 48 },
  { day: "Sun", signups: 98, completions: 39 },
];

export default function AdminAnalyticsPage() {
  const stats = mockAdminStats;
  const maxSignups = Math.max(...weeklyData.map((d) => d.signups));

  return (
    <AdminLayout>
      <div className="p-6 lg:p-8 max-w-7xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-slate-400 text-sm mt-1">Platform-wide performance metrics — June 2026</p>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Users, label: "Total Users", value: stats.totalUsers.toLocaleString(), change: "+12%", color: "text-blue-400", bg: "bg-blue-500/10" },
            { icon: Activity, label: "Daily Active", value: stats.activeToday.toLocaleString(), change: "+8%", color: "text-emerald-400", bg: "bg-emerald-500/10" },
            { icon: TrendingUp, label: "Quiz Pass Rate", value: `${stats.quizPassRate}%`, change: "+3%", color: "text-purple-400", bg: "bg-purple-500/10" },
            { icon: Award, label: "Certificates", value: stats.certificatesIssued.toLocaleString(), change: "+18%", color: "text-amber-400", bg: "bg-amber-500/10" },
          ].map(({ icon: Icon, label, value, change, color, bg }) => (
            <div key={label} className={`${bg} border border-eb-600/20 rounded-2xl p-5`}>
              <div className="flex items-center justify-between mb-3">
                <Icon className={`w-5 h-5 ${color}`} />
                <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  {change} this month
                </span>
              </div>
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-sm text-slate-400 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Weekly bar chart */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-5 h-5 text-blue-400" />
            <h3 className="font-bold text-white">Weekly Signups (This Week)</h3>
          </div>
          <div className="flex items-end gap-3 h-40">
            {weeklyData.map(({ day, signups, completions }) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex flex-col items-center gap-0.5" style={{ height: "100%" }}>
                  <div className="w-full flex-1 flex flex-col justify-end gap-0.5">
                    <div
                      className="w-full bg-emerald-500/60 rounded-t-sm"
                      style={{ height: `${(completions / maxSignups) * 100}%` }}
                      title={`Completions: ${completions}`}
                    />
                    <div
                      className="w-full bg-blue-500/60 rounded-t-sm"
                      style={{ height: `${((signups - completions) / maxSignups) * 100}%` }}
                      title={`Signups: ${signups}`}
                    />
                  </div>
                </div>
                <span className="text-xs text-slate-500">{day}</span>
                <span className="text-xs font-bold text-slate-300">{signups}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-5 mt-4 text-xs">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-blue-500/60" />Signups</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-emerald-500/60" />Completions</div>
          </div>
        </div>

        {/* Program performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-5">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" /> Top Programs by Enrollment
            </h3>
            <div className="space-y-4">
              {[
                { name: "AI Fundamentals (30 Days)", enrolled: 4210, pct: 100 },
                { name: "Productivity Mastery (21 Days)", enrolled: 3100, pct: 74 },
                { name: "Job Prep Accelerator (20 Days)", enrolled: 2300, pct: 55 },
                { name: "Growth Marketing (28 Days)", enrolled: 2750, pct: 65 },
                { name: "UX Design Foundations (14 Days)", enrolled: 1980, pct: 47 },
              ].map(({ name, enrolled, pct }) => (
                <div key={name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-300 truncate">{name}</span>
                    <span className="text-white font-semibold ml-2 flex-shrink-0">{enrolled.toLocaleString()}</span>
                  </div>
                  <ProgressBar value={pct} size="xs" animated={false} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-5">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" /> Key Ratios
            </h3>
            <div className="space-y-4">
              {[
                { label: "Activation Rate (Signup → Day 1)", value: 79, color: "green" as const },
                { label: "Week-1 Retention Rate", value: 62, color: "blue" as const },
                { label: "Quiz Pass Rate", value: 78, color: "purple" as const },
                { label: "Overall Completion Rate", value: 26, color: "amber" as const },
                { label: "Certificate Download Rate", value: 88, color: "green" as const },
              ].map(({ label, value, color }) => (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-400">{label}</span>
                    <Badge variant={color} size="sm">{value}%</Badge>
                  </div>
                  <ProgressBar value={value} size="xs" color={color} animated={false} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
