"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Download, Share2, ExternalLink, ArrowLeft, Trophy, Lock } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Certificate from "@/components/certificate/Certificate";
import Button from "@/components/ui/Button";
import { mockCertificate } from "@/lib/mockData";

export default function CertificatePage() {
  const [isEarned, setIsEarned] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [completionDate, setCompletionDate] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const earned = localStorage.getItem("eloybrain_certificate_earned") === "true";
    const saved = localStorage.getItem("eloybrain_completed_days");
    const date = localStorage.getItem("eloybrain_completion_date");
    
    setIsEarned(earned);
    setCompletedCount(saved ? JSON.parse(saved).length : 0);
    setCompletionDate(date ? new Date(date).toLocaleDateString("en-US", { 
      year: "numeric", month: "long", day: "numeric" 
    }) : null);
    setLoading(false);
  }, []);

  const cert = mockCertificate;

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full min-h-[60vh]">
          <div className="w-8 h-8 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  // Not yet earned — show locked state
  if (!isEarned) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto p-6 lg:p-8 flex flex-col items-center justify-center min-h-[70vh] text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Lock Icon */}
            <div className="w-24 h-24 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center mx-auto mb-6 shadow-xl">
              <Lock className="w-10 h-10 text-slate-400" />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">Certificate Not Unlocked Yet</h1>
            <p className="text-slate-400 text-base md:text-lg mb-6 max-w-md mx-auto">
              Complete all <span className="text-amber-400 font-bold">30 days</span> of the AI for Banking Masterclass to earn your certificate.
            </p>

            {/* Progress Bar */}
            <div className="w-full max-w-sm mx-auto mb-3">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>Your Progress</span>
                <span className="text-amber-400 font-bold">{completedCount}/30 Days</span>
              </div>
              <div className="bg-slate-700 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedCount / 30) * 100}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full"
                />
              </div>
            </div>

            <p className="text-slate-500 text-sm mb-8">
              {30 - completedCount} day{30 - completedCount !== 1 ? "s" : ""} remaining
            </p>

            <Link href="/quiz">
              <button className="bg-[#B89B6D] text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-[#A3885E] transition-all shadow-xl flex items-center gap-2 mx-auto">
                <Trophy className="w-5 h-5" />
                Continue Quizzes
              </button>
            </Link>
          </motion.div>
        </div>
      </DashboardLayout>
    );
  }

  // Earned! Show certificate
  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto p-6 lg:p-8 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Your Certificate</h1>
            <p className="text-slate-400 text-sm">Verifiable completion credential — shareable on LinkedIn</p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">Issued</span>
          </div>
        </div>

        {/* Completion Banner */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 rounded-2xl p-5 flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-full bg-amber-400 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-amber-300 font-bold text-sm">🎉 All 30 Days Completed!</p>
            <p className="text-slate-400 text-xs">
              {completionDate ? `Completed on ${completionDate}` : "Certificate auto-generated after completing all 30 days."}
            </p>
          </div>
        </motion.div>

        {/* Certificate */}
        <Certificate />

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            size="lg"
            icon={<Download className="w-4 h-4" />}
            onClick={() => alert("In production: downloads the certificate as a PDF file.")}
          >
            Download PDF
          </Button>
          <Button
            variant="secondary"
            size="lg"
            icon={<Share2 className="w-4 h-4" />}
            onClick={() => {
              navigator.clipboard.writeText(cert.shareUrl);
              alert("Share URL copied: " + cert.shareUrl);
            }}
          >
            Copy Share Link
          </Button>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(cert.shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="lg" icon={<ExternalLink className="w-4 h-4" />}>
              Share on LinkedIn
            </Button>
          </a>
        </div>

        {/* Verification Info */}
        <div className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-5">
          <h3 className="font-semibold text-white mb-3">Certificate Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {[
              { label: "Unique ID", value: cert.uniqueCode },
              { label: "Issued On", value: completionDate || "Recently" },
              { label: "Program", value: "AI for Banking Masterclass – 30 Days" },
              { label: "Recipient", value: cert.userName },
              { label: "Verification URL", value: cert.shareUrl },
              { label: "Status", value: "Valid & Immutable" },
            ].map(({ label, value }) => (
              <div key={label} className="bg-eb-750/40 rounded-xl p-3 border border-eb-600/20">
                <p className="text-xs text-slate-500 mb-1">{label}</p>
                <p className="text-sm font-medium text-white truncate">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" size="md" icon={<ArrowLeft className="w-4 h-4" />}>
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
