"use client";

import { motion } from "framer-motion";
import { Brain, Award, CheckCircle2, Star } from "lucide-react";
import { mockCertificate } from "@/lib/mockData";
import { formatDate } from "@/lib/utils";

export default function Certificate() {
  const cert = mockCertificate;

  return (
    <motion.div
      className="relative bg-gradient-to-br from-eb-800 via-eb-750 to-eb-800 border-2 border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl shadow-amber-500/10 max-w-2xl mx-auto"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, type: "spring" }}
    >
      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-20 h-20 border-l-4 border-t-4 border-amber-400/60 rounded-tl-3xl" />
      <div className="absolute top-0 right-0 w-20 h-20 border-r-4 border-t-4 border-amber-400/60 rounded-tr-3xl" />
      <div className="absolute bottom-0 left-0 w-20 h-20 border-l-4 border-b-4 border-amber-400/60 rounded-bl-3xl" />
      <div className="absolute bottom-0 right-0 w-20 h-20 border-r-4 border-b-4 border-amber-400/60 rounded-br-3xl" />

      {/* Background pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="absolute inset-0 bg-radial-glow opacity-20" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(245,158,11,0.15), transparent)" }} />

      <div className="relative z-10 p-10 lg:p-14 text-center">
        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div className="text-left">
            <p className="text-white font-bold text-lg leading-tight">EloyBrain</p>
            <p className="text-slate-400 text-xs">AI Learning Platform by NexroLab</p>
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-3">
          Certificate of Completion
        </p>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-amber-500/40" />
          <Award className="w-6 h-6 text-amber-400" />
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-amber-500/40" />
        </div>

        {/* Body */}
        <p className="text-slate-400 text-sm mb-3">This is to certify that</p>
        <h1 className="text-4xl font-black text-white mb-3 tracking-tight">{cert.userName}</h1>
        <p className="text-slate-400 text-sm mb-2">has successfully completed</p>
        <h2 className="text-2xl font-bold text-amber-300 mb-6">{cert.programTitle}</h2>

        {/* Stars */}
        <div className="flex items-center justify-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
          ))}
        </div>

        {/* Details */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Issued On", value: formatDate(cert.issuedAt) },
            { label: "Certificate ID", value: cert.uniqueCode },
            { label: "Status", value: "Verified ✓" },
          ].map(({ label, value }) => (
            <div key={label} className="bg-eb-750/50 border border-eb-600/20 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-1">{label}</p>
              <p className="text-xs font-bold text-white">{value}</p>
            </div>
          ))}
        </div>

        {/* Bottom divider */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-amber-500/30" />
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-amber-500/30" />
        </div>

        <p className="text-xs text-slate-500">
          Verify this certificate at{" "}
          <span className="text-blue-400">{cert.shareUrl}</span>
        </p>
      </div>
    </motion.div>
  );
}
