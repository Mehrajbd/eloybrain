// SSR: Admin content management
import AdminLayout from "@/components/layout/AdminLayout";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { mockDayTimeline } from "@/lib/mockData";
import { FileText, Plus, Edit, Trash2, Eye } from "lucide-react";

export const metadata = { title: "Content Management" };

export default function AdminContentPage() {
  return (
    <AdminLayout>
      <div className="p-6 lg:p-8 max-w-7xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Content Management</h1>
            <p className="text-slate-400 text-sm mt-1">Create and manage day-wise lessons</p>
          </div>
          <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
            Add New Day
          </Button>
        </div>

        {/* Program selector */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-400">Program:</span>
            <select className="bg-eb-750 border border-eb-600/40 text-white text-sm rounded-xl px-3 py-2 focus:outline-none">
              <option>AI Fundamentals in 30 Days</option>
              <option>Productivity Mastery: 21 Days</option>
              <option>Growth Marketing Blueprint</option>
              <option>UX Design Foundations</option>
              <option>Job Prep Accelerator</option>
            </select>
          </div>
        </div>

        {/* Content table */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 p-5 border-b border-eb-600/20">
            <FileText className="w-4 h-4 text-purple-400" />
            <h3 className="font-bold text-white">Day-Wise Lessons</h3>
            <Badge variant="gray" size="sm">{mockDayTimeline.length} days</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-eb-600/20">
                  {["Day", "Title", "Status", "Quiz", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockDayTimeline.map((day, i) => (
                  <tr key={day.day} className={`border-b border-eb-600/10 hover:bg-white/3 ${i === mockDayTimeline.length - 1 ? "border-0" : ""}`}>
                    <td className="px-5 py-3">
                      <span className="text-sm font-bold text-blue-300">Day {day.day}</span>
                    </td>
                    <td className="px-5 py-3 text-white">{day.title}</td>
                    <td className="px-5 py-3">
                      <Badge variant={day.status === "completed" ? "green" : day.status === "current" ? "blue" : "gray"} dot>
                        {day.status === "completed" ? "Published" : day.status === "current" ? "Active" : "Draft"}
                      </Badge>
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant="purple" size="sm">5 Qs</Badge>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button className="text-slate-400 hover:text-blue-400 p-1.5 rounded-lg hover:bg-blue-500/10 transition-all" title="Preview">
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-all" title="Edit">
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button className="text-slate-400 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-500/10 transition-all" title="Delete">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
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
