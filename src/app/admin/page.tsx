// SSR: Admin dashboard — server renders analytics
import AdminLayout from "@/components/layout/AdminLayout";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import { mockAdminStats, mockAdminUsers } from "@/lib/mockData";
import {
  Users,
  TrendingUp,
  BarChart3,
  Award,
  BookOpen,
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Clock,
} from "lucide-react";

export const metadata = { title: "Admin Dashboard" };

export default function AdminPage() {
  const stats = mockAdminStats;

  return (
    <AdminLayout>
      <div className="p-6 lg:p-8 space-y-6 max-w-7xl">
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Overview</h1>
          <p className="text-slate-400 text-sm mt-1">
            Platform analytics — June 2026
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {[
            { icon: Users, label: "Total Users", value: stats.totalUsers.toLocaleString(), color: "text-blue-400", bg: "bg-blue-500/10" },
            { icon: Activity, label: "Active Today", value: stats.activeToday.toLocaleString(), color: "text-emerald-400", bg: "bg-emerald-500/10" },
            { icon: TrendingUp, label: "Quiz Pass Rate", value: `${stats.quizPassRate}%`, color: "text-purple-400", bg: "bg-purple-500/10" },
            { icon: BarChart3, label: "Completion Rate", value: `${stats.completionRate}%`, color: "text-cyan-400", bg: "bg-cyan-500/10" },
            { icon: BookOpen, label: "Programs", value: stats.totalPrograms, color: "text-amber-400", bg: "bg-amber-500/10" },
            { icon: Award, label: "Certificates", value: stats.certificatesIssued.toLocaleString(), color: "text-pink-400", bg: "bg-pink-500/10" },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <div key={label} className={`${bg} border border-eb-600/20 rounded-2xl p-4`}>
              <Icon className={`w-5 h-5 ${color} mb-2`} />
              <p className={`text-xl font-bold ${color}`}>{value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Quick metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quiz pass rate */}
          <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-5">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-400" /> Quiz Performance
            </h3>
            <div className="space-y-3">
              {[
                { label: "AI Fundamentals", rate: 82 },
                { label: "Productivity Mastery", rate: 78 },
                { label: "Growth Marketing", rate: 71 },
                { label: "UX Design", rate: 88 },
                { label: "Job Prep", rate: 75 },
              ].map(({ label, rate }) => (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">{label}</span>
                    <span className="text-white font-medium">{rate}%</span>
                  </div>
                  <ProgressBar value={rate} size="xs" color={rate >= 80 ? "green" : rate >= 70 ? "blue" : "amber"} animated={false} />
                </div>
              ))}
            </div>
          </div>

          {/* Completion funnel */}
          <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-5">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-400" /> Enrollment Funnel
            </h3>
            <div className="space-y-3">
              {[
                { label: "Signed Up", count: 12430, pct: 100, color: "blue" as const },
                { label: "Started Onboarding", count: 11800, pct: 95, color: "blue" as const },
                { label: "Completed Day 1", count: 9800, pct: 79, color: "purple" as const },
                { label: "Reached Day 7", count: 6200, pct: 50, color: "amber" as const },
                { label: "Completed Program", count: 3218, pct: 26, color: "green" as const },
              ].map(({ label, count, pct, color }) => (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">{label}</span>
                    <span className="text-white font-medium">{count.toLocaleString()} ({pct}%)</span>
                  </div>
                  <ProgressBar value={pct} size="xs" color={color} animated={false} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent users table */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-eb-600/20">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-400" /> Recent Users
            </h3>
            <a href="/admin/users" className="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
              View all <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-eb-600/20 text-left">
                  {["User", "Program", "Day", "Streak", "Joined", "Status"].map((h) => (
                    <th key={h} className="px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockAdminUsers.map((user, i) => (
                  <tr key={user.id} className={`border-b border-eb-600/10 hover:bg-white/3 transition-colors ${i === mockAdminUsers.length - 1 ? "border-0" : ""}`}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-white">{user.name}</p>
                          <p className="text-xs text-slate-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-slate-300">{user.program}</td>
                    <td className="px-5 py-3.5">
                      <span className="font-medium text-white">{user.day}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-amber-300 font-medium">🔥 {user.streak}</span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-400 text-xs">{user.joined}</td>
                    <td className="px-5 py-3.5">
                      {user.day === 30 ? (
                        <Badge variant="green" dot>Completed</Badge>
                      ) : user.day === user.streak ? (
                        <Badge variant="blue" dot>Active</Badge>
                      ) : (
                        <Badge variant="amber" dot>Enrolled</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
