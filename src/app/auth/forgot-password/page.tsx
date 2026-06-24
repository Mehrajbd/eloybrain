"use client";
// CSR: Forgot password — email OTP flow

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Mail, ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

type Step = "email" | "otp" | "reset" | "done";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setStep("otp");
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setStep("reset");
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setStep("done");
  };

  const steps: Step[] = ["email", "otp", "reset", "done"];
  const stepIndex = steps.indexOf(step);

  return (
    <div className="min-h-screen bg-eb-900 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="absolute inset-0 bg-radial-glow" />

      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mb-10 justify-center">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Eloy<span className="gradient-text">Brain</span></span>
        </Link>

        {/* Progress dots */}
        <div className="flex items-center gap-2 mb-8 justify-center">
          {["Email", "OTP", "Reset", "Done"].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full transition-all ${i <= stepIndex ? "bg-blue-400" : "bg-eb-600"}`} />
              {i < 3 && <div className={`w-8 h-px ${i < stepIndex ? "bg-blue-400/50" : "bg-eb-600/50"}`} />}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="bg-eb-800/80 border border-eb-600/30 rounded-2xl p-8 backdrop-blur-sm">
          <AnimatePresence mode="wait">
            {step === "email" && (
              <motion.div key="email" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h1 className="text-2xl font-bold text-white mb-2">Reset Password</h1>
                <p className="text-slate-400 text-sm mb-6">Enter your email and we&apos;ll send you a verification code.</p>
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <Input
                    label="Email address"
                    type="email"
                    placeholder="you@example.com"
                    icon={<Mail className="w-4 h-4" />}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} iconRight={<ArrowRight className="w-4 h-4" />}>
                    Send Reset Code
                  </Button>
                </form>
              </motion.div>
            )}

            {step === "otp" && (
              <motion.div key="otp" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h1 className="text-2xl font-bold text-white mb-2">Check Your Email</h1>
                <p className="text-slate-400 text-sm mb-6">
                  We sent a 6-digit code to <strong className="text-white">{email}</strong>
                </p>
                <form onSubmit={handleOtpSubmit} className="space-y-4">
                  <Input
                    label="Verification code"
                    type="text"
                    placeholder="000000"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    hint="Check your spam folder if you don't see it"
                    required
                  />
                  <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} iconRight={<ArrowRight className="w-4 h-4" />}>
                    Verify Code
                  </Button>
                </form>
                <button onClick={() => setStep("email")} className="flex items-center gap-1 text-sm text-slate-400 hover:text-white mt-3 transition-colors">
                  <ArrowLeft className="w-3 h-3" /> Back
                </button>
              </motion.div>
            )}

            {step === "reset" && (
              <motion.div key="reset" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h1 className="text-2xl font-bold text-white mb-2">New Password</h1>
                <p className="text-slate-400 text-sm mb-6">Choose a strong password for your account.</p>
                <form onSubmit={handleResetSubmit} className="space-y-4">
                  <Input
                    label="New password"
                    type="password"
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Input
                    label="Confirm new password"
                    type="password"
                    placeholder="Repeat your password"
                    required
                  />
                  <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} iconRight={<ArrowRight className="w-4 h-4" />}>
                    Reset Password
                  </Button>
                </form>
              </motion.div>
            )}

            {step === "done" && (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Password Reset!</h2>
                <p className="text-slate-400 text-sm mb-6">Your password has been updated successfully.</p>
                <Link href="/auth/login">
                  <Button variant="primary" size="lg" fullWidth>Sign in to EloyBrain</Button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="text-center mt-6">
          <Link href="/auth/login" className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1 justify-center">
            <ArrowLeft className="w-3 h-3" /> Back to Sign in
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
