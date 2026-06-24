"use client";
// CSR: Login page — interactive form with real-time validation

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Brain, Mail, Lock, ArrowRight, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    // Simulate auth (replace with real NextAuth call)
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-eb-900 flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-eb-800 to-eb-900 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 bg-radial-glow" />

        {/* Floating elements */}
        <motion.div
          className="absolute top-20 right-20 w-32 h-32 rounded-3xl bg-blue-500/10 border border-blue-500/20"
          animate={{ rotate: [0, 5, 0], y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-32 left-20 w-24 h-24 rounded-2xl bg-cyan-500/10 border border-cyan-500/20"
          animate={{ rotate: [0, -5, 0], y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />

        <div className="relative z-10 max-w-sm text-center">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/40">
            <Brain className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            One Phase a Day.
            <br />
            <span className="gradient-text">One Step Closer.</span>
          </h2>
          <p className="text-slate-400 leading-relaxed">
            Continue your learning journey with structured day-wise lessons and quiz-gated progress.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-8">
            {[
              { val: "12,400+", label: "Learners" },
              { val: "94%", label: "Completion" },
              { val: "3,200+", label: "Certificates" },
            ].map(({ val, label }) => (
              <div key={label} className="bg-eb-750/50 border border-eb-600/20 rounded-xl p-3">
                <p className="text-blue-300 font-bold text-lg">{val}</p>
                <p className="text-slate-500 text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 lg:max-w-md flex items-center justify-center p-6 lg:p-10">
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Mobile logo */}
          <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Eloy<span className="gradient-text">Brain</span></span>
          </Link>

          <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
          <p className="text-slate-400 mb-8">
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
              Sign up free
            </Link>
          </p>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              icon={<Mail className="w-4 h-4" />}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={<Lock className="w-4 h-4" />}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-eb-600 bg-eb-750 text-blue-500" />
                Remember me
              </label>
              <Link href="/auth/forgot-password" className="text-blue-400 hover:text-blue-300 transition-colors">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Sign in
            </Button>
          </form>

          {/* Demo access */}
          <div className="mt-4">
            <Button
              variant="secondary"
              size="lg"
              fullWidth
              icon={<Zap className="w-4 h-4 text-amber-400" />}
              onClick={() => router.push("/dashboard")}
            >
              Continue as Demo User
            </Button>
          </div>

          <p className="text-xs text-slate-500 text-center mt-6">
            By continuing, you agree to our{" "}
            <Link href="#" className="text-slate-400 underline">Terms</Link> and{" "}
            <Link href="#" className="text-slate-400 underline">Privacy Policy</Link>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
