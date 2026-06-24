"use client";
// CSR: Profile & Settings — interactive form with live updates

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Bell,
  Globe,
  Camera,
  Save,
  CheckCircle2,
  Crown,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Badge from "@/components/ui/Badge";
import { mockUser } from "@/lib/mockData";

type Tab = "account" | "password" | "preferences" | "plan";

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "account", label: "Account", icon: <User className="w-4 h-4" /> },
  { id: "password", label: "Password", icon: <Lock className="w-4 h-4" /> },
  { id: "preferences", label: "Preferences", icon: <Bell className="w-4 h-4" /> },
  { id: "plan", label: "Plan", icon: <Crown className="w-4 h-4" /> },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>("account");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: mockUser.name, email: mockUser.email });
  const [passwords, setPasswords] = useState({ current: "", newPass: "", confirm: "" });
  const [prefs, setPrefs] = useState({ emailDigest: true, streakReminder: true, timezone: "UTC+0" });

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto p-6 lg:p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white">Profile & Settings</h1>
          <p className="text-slate-400 text-sm mt-1">Manage your account, password, and preferences</p>
        </div>

        {/* Profile card */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-5 mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                {mockUser.name.charAt(0)}
              </div>
              <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-eb-700 border border-eb-600/50 flex items-center justify-center hover:bg-eb-600 transition-colors">
                <Camera className="w-3 h-3 text-slate-300" />
              </button>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">{mockUser.name}</h2>
              <p className="text-slate-400 text-sm">{mockUser.email}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="blue" size="sm">Student</Badge>
                <Badge variant="amber" size="sm">🔥 {mockUser.streak} streak</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-eb-800/50 border border-eb-600/20 rounded-xl p-1 mb-6">
          {tabs.map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === id
                  ? "bg-blue-600/20 text-blue-300 border border-blue-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {icon} <span className="hidden sm:block">{label}</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6"
        >
          {activeTab === "account" && (
            <div className="space-y-4">
              <h3 className="font-semibold text-white mb-4">Account Information</h3>
              <Input
                label="Display name"
                type="text"
                icon={<User className="w-4 h-4" />}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <Input
                label="Email address"
                type="email"
                icon={<Mail className="w-4 h-4" />}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <div className="pt-2">
                <Button
                  variant="primary"
                  size="md"
                  loading={loading}
                  onClick={handleSave}
                  icon={saved ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
                >
                  {saved ? "Saved!" : "Save Changes"}
                </Button>
              </div>
            </div>
          )}

          {activeTab === "password" && (
            <div className="space-y-4">
              <h3 className="font-semibold text-white mb-4">Change Password</h3>
              <Input
                label="Current password"
                type="password"
                icon={<Lock className="w-4 h-4" />}
                value={passwords.current}
                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                placeholder="Enter current password"
              />
              <Input
                label="New password"
                type="password"
                icon={<Lock className="w-4 h-4" />}
                value={passwords.newPass}
                onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })}
                placeholder="At least 8 characters"
                hint="Use a mix of letters, numbers, and symbols"
              />
              <Input
                label="Confirm new password"
                type="password"
                icon={<Lock className="w-4 h-4" />}
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                placeholder="Repeat new password"
                error={
                  passwords.confirm && passwords.newPass !== passwords.confirm
                    ? "Passwords do not match"
                    : undefined
                }
              />
              <div className="pt-2">
                <Button variant="primary" size="md" loading={loading} onClick={handleSave} icon={<Save className="w-4 h-4" />}>
                  Update Password
                </Button>
              </div>
            </div>
          )}

          {activeTab === "preferences" && (
            <div className="space-y-5">
              <h3 className="font-semibold text-white mb-4">Notification Preferences</h3>
              {[
                { key: "emailDigest", label: "Daily Email Digest", desc: "Receive a daily summary of your learning progress" },
                { key: "streakReminder", label: "Streak Reminders", desc: "Get notified if you're about to lose your streak" },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between p-4 bg-eb-750/40 border border-eb-600/20 rounded-xl">
                  <div>
                    <p className="font-medium text-white text-sm">{label}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
                  </div>
                  <button
                    onClick={() => setPrefs({ ...prefs, [key]: !prefs[key as keyof typeof prefs] })}
                    className={`w-11 h-6 rounded-full transition-all ${prefs[key as keyof typeof prefs] ? "bg-blue-600" : "bg-eb-600"} relative flex-shrink-0`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${prefs[key as keyof typeof prefs] ? "left-6" : "left-1"}`} />
                  </button>
                </div>
              ))}
              <div>
                <label className="text-sm font-medium text-slate-300 mb-2 block">Timezone</label>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-slate-400" />
                  <select
                    className="bg-eb-750 border border-eb-600/40 text-white text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-blue-500/50"
                    value={prefs.timezone}
                    onChange={(e) => setPrefs({ ...prefs, timezone: e.target.value })}
                  >
                    {["UTC-8", "UTC-5", "UTC+0", "UTC+1", "UTC+5:30", "UTC+8", "UTC+9"].map(tz => (
                      <option key={tz} value={tz}>{tz}</option>
                    ))}
                  </select>
                </div>
              </div>
              <Button variant="primary" size="md" loading={loading} onClick={handleSave} icon={<Save className="w-4 h-4" />}>
                Save Preferences
              </Button>
            </div>
          )}

          {activeTab === "plan" && (
            <div>
              <h3 className="font-semibold text-white mb-4">Current Plan</h3>
              <div className="bg-gradient-to-br from-blue-900/30 to-eb-750 border border-blue-500/20 rounded-2xl p-5 mb-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Crown className="w-5 h-5 text-amber-400" />
                    <span className="font-bold text-white text-lg">Free Plan</span>
                  </div>
                  <Badge variant="green" dot>Active</Badge>
                </div>
                <ul className="space-y-2 text-sm text-slate-300">
                  {["1 Program at a time", "Quiz-gated progress", "Basic streak tracking", "Certificate on completion"].map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gradient-to-br from-amber-900/20 to-eb-800 border border-amber-500/20 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Crown className="w-5 h-5 text-amber-400" />
                  <span className="font-bold text-amber-300">Pro Plan — Coming Soon</span>
                </div>
                <ul className="space-y-2 text-sm text-slate-300 mb-4">
                  {["Unlimited programs", "Priority support", "Advanced analytics", "Early access to new tracks"].map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> {f}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="md">Join Waitlist</Button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
