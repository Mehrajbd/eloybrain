"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  BarChart3,
  FileText,
  Users,
  TrendingUp,
  Settings,
  Menu,
  X,
  LogOut,
  Shield,
  Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminNav = [
  { label: "Overview", href: "/admin", icon: BarChart3 },
  { label: "Content", href: "/admin/content", icon: FileText },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Analytics", href: "/admin/analytics", icon: TrendingUp },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-eb-700/40">
        <Link href="/admin" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-lg">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-white block leading-tight">EloyBrain</span>
            <span className="text-xs text-purple-400 flex items-center gap-1">
              <Shield className="w-3 h-3" /> Admin Panel
            </span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {adminNav.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                active
                  ? "bg-purple-600/20 text-purple-300 border border-purple-500/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
              onClick={() => setSidebarOpen(false)}
            >
              <Icon className={cn("w-4 h-4", active ? "text-purple-400" : "text-slate-500 group-hover:text-slate-300")} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-eb-700/40">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-all"
        >
          <LogOut className="w-4 h-4" />
          Exit Admin
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-eb-900 overflow-hidden">
      <aside className="hidden lg:flex flex-col w-60 bg-eb-800/60 border-r border-eb-700/30 flex-shrink-0">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              className="lg:hidden fixed inset-y-0 left-0 z-50 w-60 bg-eb-800 border-r border-eb-700/30 flex flex-col"
              initial={{ x: -240 }} animate={{ x: 0 }} exit={{ x: -240 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex-shrink-0 h-16 bg-eb-800/30 border-b border-eb-700/30 flex items-center justify-between px-4 lg:px-8">
          <button className="lg:hidden text-slate-400 hover:text-white p-2 rounded-lg" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-slate-300 font-medium">Admin Console</span>
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <button className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white font-bold text-xs">
              A
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
