"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  LayoutDashboard,
  BookOpen,
  TrendingUp,
  Award,
  User,
  Settings,
  ChevronRight,
  Menu,
  X,
  LogOut,
  Bell,
  Flame,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { mockUser, mockProgress } from "@/lib/mockData";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Programs", href: "/programs", icon: BookOpen },
  { label: "Quiz Section", href: "/quiz", icon: HelpCircle },
  { label: "Progress", href: "/progress", icon: TrendingUp },
  { label: "Certificate", href: "/certificate", icon: Award },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/profile", icon: Settings },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-eb-700/40">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-white">
            Eloy<span className="gradient-text">Brain</span>
          </span>
        </Link>
      </div>

      {/* User info */}
      <div className="p-4 m-4 rounded-xl bg-eb-750/50 border border-eb-600/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
            {mockUser.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">{mockUser.name}</p>
            <p className="text-xs text-slate-400 truncate">AI Fundamentals · Day {mockProgress.currentDay}/30</p>
          </div>
        </div>
        {/* Streak */}
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-eb-600/20">
          <Flame className="w-4 h-4 text-amber-400" />
          <span className="text-sm font-semibold text-amber-300">{mockUser.streak} day streak</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href + label}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                active
                  ? "bg-blue-600/20 text-blue-300 border border-blue-500/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
              onClick={() => setSidebarOpen(false)}
            >
              <Icon className={cn("w-4 h-4", active ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300")} />
              {label}
              {active && <ChevronRight className="w-3 h-3 ml-auto text-blue-400" />}
            </Link>
          );
        })}
      </nav>

      {/* Sign out */}
      <div className="p-4 border-t border-eb-700/40">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-eb-900 overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-eb-800/50 border-r border-eb-700/30 flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              className="lg:hidden fixed left-0 top-0 bottom-0 z-50 w-64 bg-eb-800 border-r border-eb-700/30 flex flex-col"
              initial={{ x: -256 }}
              animate={{ x: 0 }}
              exit={{ x: -256 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex-shrink-0 h-16 bg-eb-800/30 border-b border-eb-700/30 flex items-center justify-between px-4 lg:px-8">
          <button
            className="lg:hidden text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/10"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="hidden lg:block">
            <p className="text-slate-400 text-sm">
              Welcome back, <span className="text-white font-medium">{mockUser.name.split(" ")[0]}</span> 👋
            </p>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button className="relative text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
              {mockUser.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
          {children}
        </main>
      </div>
    </div>
  );
}
