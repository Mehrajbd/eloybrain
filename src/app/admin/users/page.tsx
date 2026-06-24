// SSR: Admin users management
import AdminLayout from "@/components/layout/AdminLayout";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { mockAdminUsers } from "@/lib/mockData";
import { Users, Search, Filter, MoreHorizontal } from "lucide-react";

export const metadata = { title: "User Management" };

export default function AdminUsersPage() {
  return (
    <AdminLayout>
      <div className="p-6 lg:p-8 max-w-7xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">User Management</h1>
            <p className="text-slate-400 text-sm mt-1">View, manage, and support learners</p>
          </div>
          <Badge variant="blue" size="md">{mockAdminUsers.length} total users (demo)</Badge>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-eb-800/60 border border-eb-600/30 rounded-xl px-3 py-2 flex-1 max-w-xs">
            <Search className="w-4 h-4 text-slate-400" />
            <input placeholder="Search users..." className="bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none flex-1" />
          </div>
          <Button variant="secondary" size="md" icon={<Filter className="w-4 h-4" />}>Filter</Button>
        </div>

        {/* Users table */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 p-5 border-b border-eb-600/20">
            <Users className="w-4 h-4 text-blue-400" />
            <h3 className="font-bold text-white">All Users</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-eb-600/20">
                  {["User", "Program", "Day Progress", "Streak", "Joined", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockAdminUsers.map((user, i) => (
                  <tr key={user.id} className={`border-b border-eb-600/10 hover:bg-white/3 transition-colors ${i === mockAdminUsers.length - 1 ? "border-0" : ""}`}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-sm font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-white">{user.name}</p>
                          <p className="text-xs text-slate-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-300 text-xs max-w-xs truncate">{user.program}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-eb-700 rounded-full overflow-hidden min-w-[60px]">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${Math.round((user.day / 30) * 100)}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-400 flex-shrink-0">Day {user.day}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-amber-300 font-medium">🔥 {user.streak}</span>
                    </td>
                    <td className="px-5 py-4 text-slate-400 text-xs">{user.joined}</td>
                    <td className="px-5 py-4">
                      {user.day >= 30 ? (
                        <Badge variant="green" dot>Completed</Badge>
                      ) : user.streak > 5 ? (
                        <Badge variant="blue" dot>Active</Badge>
                      ) : (
                        <Badge variant="amber" dot>Enrolled</Badge>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <button className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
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
