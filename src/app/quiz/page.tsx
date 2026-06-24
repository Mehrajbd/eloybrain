"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import NextImage from "next/image";
import { 
  ChevronLeft, 
  ChevronRight, 
  FileText, 
  HelpCircle, 
  Eye, 
  Check, 
  X,
  Type,
  Volume2,
  Video,
  Image as ImageIcon,
  Plus,
  Trash2,
  Edit2,
  MoreHorizontal,
  LayoutDashboard,
  Brain,
  Trophy,
  Star,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
import Link from "next/link";

// Curriculum Data (30 Days of AI for Banking)
const fullCurriculum = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  tool: i % 3 === 0 ? "ChatGPT" : i % 3 === 1 ? "Microsoft Copilot" : "Google Gemini",
  title: [
    "Write Professional Banking Emails", "Summarize Long Reports", "AI-Powered Excel Formulas", "Generate PowerPoint Presentations",
    "Loan Application Analysis", "Polish Professional Writing", "Customer Service Scripts", "Meeting Notes & Action Items",
    "Risk Summary Reports", "Data Analysis in Excel", "Regulatory Compliance Checks", "Create Visual Reports",
    "Write Credit Analysis Memos", "Research Competitor Products", "Draft Internal Policy Documents", "Automate Word Formatting",
    "Create Training Materials", "Transcribe Client Meetings", "Analyze Customer Feedback", "Market Research Reports",
    "Prepare for Client Meetings", "Create Financial Models", "Write Proposal Documents", "Marketing Copy for Banking",
    "Fraud Detection Pattern Analysis", "Automate Monthly Reporting", "Draft Shareholder Communications", "Economic Outlook Briefings",
    "Performance Review Templates", "Build Your AI Workflow"
  ][i],
  useCase: `Mastering AI tools for ${[
    "communication", "reports", "spreadsheets", "presentations", "analysis", "writing", "support", "organization", "risk management", "data insights"
  ][i % 10]} in a banking environment.`,
  task: `Perform a specific task using AI tools to optimize your banking workflow for Day ${i+1}.`,
  answer: ""
}));

export default function QuizSectionPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDay, setSelectedDay] = useState(1);
  const [userAnswer, setUserAnswer] = useState("");
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  // Load saved progress from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("eloybrain_completed_days");
    if (saved) {
      setCompletedDays(JSON.parse(saved));
    }
  }, []);

  const currentModule = fullCurriculum.find(d => d.day === selectedDay) || fullCurriculum[0];
  const totalCompleted = completedDays.length;
  const isAllComplete = totalCompleted >= 30;

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleDaySelect = (day: number) => {
    setSelectedDay(day);
    setUserAnswer("");
    setCurrentStep(1);
  };

  const handleSave = () => {
    if (!userAnswer.trim()) {
      alert("Please write your response before submitting!");
      return;
    }

    const newCompleted = completedDays.includes(selectedDay)
      ? completedDays
      : [...completedDays, selectedDay];

    setCompletedDays(newCompleted);
    localStorage.setItem("eloybrain_completed_days", JSON.stringify(newCompleted));
    localStorage.setItem(`eloybrain_answer_day_${selectedDay}`, userAnswer);

    // Check if ALL 30 days completed
    if (newCompleted.length >= 30) {
      localStorage.setItem("eloybrain_certificate_earned", "true");
      localStorage.setItem("eloybrain_completion_date", new Date().toISOString());
      setShowCompletionModal(true);
    } else {
      // Auto-advance to next day
      const nextDay = selectedDay < 30 ? selectedDay + 1 : selectedDay;
      setSelectedDay(nextDay);
      setUserAnswer("");
      setCurrentStep(1);
      alert(`✅ Day ${selectedDay} Complete! Moving to Day ${nextDay}.`);
    }
  };

  return (
    <DashboardLayout>
      {/* 🎓 30-Day Completion Modal */}
      <AnimatePresence>
        {showCompletionModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md px-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 200 }}
              className="bg-white rounded-[2rem] md:rounded-[3rem] p-8 md:p-14 max-w-lg w-full text-center shadow-[0_40px_120px_-20px_rgba(0,0,0,0.3)] relative overflow-hidden"
            >
              {/* Background Decorations */}
              <div className="absolute top-0 left-0 w-40 h-40 bg-amber-500/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-indigo-500/5 rounded-full translate-x-1/2 translate-y-1/2" />
              
              {/* Trophy Icon with Animation */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: [0, -10, 10, -5, 5, 0] }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-amber-200"
              >
                <Trophy className="w-10 h-10 md:w-14 md:h-14 text-white" />
              </motion.div>

              {/* Stars */}
              <div className="flex justify-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.08 }}
                  >
                    <Star className="w-5 h-5 md:w-6 md:h-6 fill-amber-400 text-amber-400" />
                  </motion.div>
                ))}
              </div>

              <h2 className="text-2xl md:text-4xl font-black text-slate-800 mb-3 leading-tight">
                Congratulations! 🎉
              </h2>
              <p className="text-slate-500 text-base md:text-lg mb-2 font-semibold">
                You have completed all <span className="text-amber-500 font-black">30 Days</span> of the
              </p>
              <p className="text-[#1B2B48] font-black text-sm md:text-base uppercase tracking-widest mb-8">
                AI for Banking Masterclass
              </p>

              {/* Progress Bar - Fully Filled */}
              <div className="bg-slate-100 rounded-full h-2.5 mb-8 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full"
                />
              </div>

              <p className="text-slate-400 text-sm mb-8">
                Your certificate has been generated and is ready to download.
              </p>

              <div className="flex gap-3 flex-col sm:flex-row">
                <Link href="/certificate" className="flex-1">
                  <button className="w-full bg-[#1B2B48] text-white px-6 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#243755] transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2">
                    <Trophy className="w-5 h-5" /> View Certificate
                  </button>
                </Link>
                <button
                  onClick={() => setShowCompletionModal(false)}
                  className="flex-1 bg-slate-50 text-slate-500 px-6 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-100 transition-all border border-slate-200"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-[#F8F9FB] pb-40">
        
        {/* Header Navigation (Matching Image Style) */}
        <div className="bg-white border-b border-slate-200 px-4 md:px-8 py-3 md:py-4 mb-6 md:mb-8 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2 md:gap-4 font-black">
                    <button onClick={() => window.history.back()} className="flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1.5 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-100">
                        <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-slate-800" />
                        <span className="text-[11px] md:text-sm font-bold text-slate-800 whitespace-nowrap">Dashboard</span>
                    </button>
                </div>

                <div className="flex items-center gap-2 md:gap-6">
                    <div className="hidden sm:flex items-center gap-2 bg-white border border-slate-200 px-3 md:px-4 py-2 rounded-xl shadow-sm cursor-pointer hover:bg-slate-50 transition-colors">
                        <div className="w-5 h-5 md:w-6 md:h-6 rounded-lg bg-indigo-500 text-white flex items-center justify-center text-[9px] md:text-[10px] font-black uppercase">EN</div>
                        <span className="text-[10px] md:text-xs font-bold text-slate-700">English</span>
                        <ChevronRight className="w-3 h-3 text-slate-400 rotate-90" />
                    </div>
                    <div className="flex items-center gap-2 md:gap-3 pl-2 md:pl-4 border-l border-slate-200">
                        <div className="text-right hidden md:block">
                            <p className="text-xs font-black text-slate-800 tracking-tighter line-clamp-1">Super Admin</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Instructor</p>
                        </div>
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden ring-1 ring-slate-100 relative">
                            <NextImage src="https://api.dicebear.com/8.x/avataaars/svg?seed=Super" alt="User Avatar" fill className="object-cover" />
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Progress Steps (Matching Header of Image 2 & 3) */}
        <div className="max-w-6xl mx-auto mb-8 px-4">
          <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 p-4 md:p-8 flex items-center justify-center shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 bg-[#B89B6D] h-full" />
              
              <div className="flex items-center w-full max-w-2xl px-2 md:px-12 relative">
                  {/* Step 1: Instructions */}
                  <div className="flex-1 flex flex-col items-center relative z-10">
                      <div className={`w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${currentStep >= 1 ? "bg-[#B89B6D] border-[#B89B6D] text-white shadow-lg shadow-tan-100" : "bg-white border-slate-200 text-slate-400"}`}>
                          <FileText className="w-4 h-4 md:w-6 md:h-6" />
                      </div>
                      <span className={`mt-2 md:mt-3 text-[8px] md:text-[10px] font-black uppercase tracking-widest ${currentStep >= 1 ? "text-slate-800" : "text-slate-400"}`}>Instructions</span>
                  </div>
                  
                  <div className={`h-[1px] md:h-[2px] flex-1 transition-all duration-700 ${currentStep > 1 ? "bg-[#B89B6D]" : "bg-slate-100"}`} />

                  {/* Step 2: Questions */}
                  <div className="flex-1 flex flex-col items-center relative z-10">
                      <div className={`w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${currentStep >= 2 ? "bg-[#B89B6D] border-[#B89B6D] text-white shadow-lg shadow-tan-100" : "bg-white border-slate-200 text-slate-400"}`}>
                          <HelpCircle className="w-4 h-4 md:w-6 md:h-6" />
                      </div>
                      <span className={`mt-2 md:mt-3 text-[8px] md:text-[10px] font-black uppercase tracking-widest ${currentStep >= 2 ? "text-slate-800" : "text-slate-400"}`}>Questions</span>
                  </div>

                  <div className={`h-[1px] md:h-[2px] flex-1 transition-all duration-700 ${currentStep > 2 ? "bg-[#B89B6D]" : "bg-slate-100"}`} />

                  {/* Step 3: Review */}
                  <div className="flex-1 flex flex-col items-center relative z-10">
                      <div className={`w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${currentStep >= 3 ? "bg-[#B89B6D] border-[#B89B6D] text-white shadow-lg shadow-tan-100" : "bg-white border-slate-200 text-slate-400"}`}>
                          <Eye className="w-4 h-4 md:w-6 md:h-6" />
                      </div>
                      <span className={`mt-2 md:mt-3 text-[8px] md:text-[10px] font-black uppercase tracking-widest ${currentStep >= 3 ? "text-slate-800" : "text-slate-400"}`}>Review</span>
                  </div>
              </div>
              
              <div className="hidden sm:flex absolute right-12 top-1/2 -translate-y-1/2 items-center gap-3 text-slate-400 font-black text-[10px] uppercase tracking-widest cursor-pointer hover:text-slate-800 transition-all group">
                  <div className="w-9 h-9 rounded-full border-2 border-slate-100 flex items-center justify-center group-hover:border-slate-300 transition-colors">
                    <Eye className="w-4 h-4" />
                  </div>
                  Review
              </div>
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="max-w-6xl mx-auto px-4">
            <AnimatePresence mode="wait">
                {currentStep === 1 && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }}
                        className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-200 p-6 md:p-12 shadow-sm min-h-[500px] md:min-h-[600px] relative overflow-hidden"
                    >
                        <div className="mb-8 md:mb-10">
                            <h2 className="text-xl md:text-2xl font-black text-slate-800 mb-2">Build Day {selectedDay} Program</h2>
                            <p className="text-[10px] md:text-sm text-slate-400 font-bold uppercase tracking-widest">{currentModule.tool} Mastery Session</p>
                        </div>

                        <div className="space-y-8 md:space-y-12">
                            <div>
                                <h3 className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 md:mb-6">Instruction Type</h3>
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-12">
                                    {[
                                        { label: "Text", icon: Type, desc: "Write guide" },
                                        { label: "Audio", icon: Volume2, desc: "Voice brief" },
                                        { label: "Video", icon: Video, desc: "Upload cast" },
                                        { label: "Image", icon: ImageIcon, desc: "Diagram" }
                                    ].map((type, i) => (
                                        <div key={type.label} className={`group p-3 md:p-6 rounded-2xl md:rounded-3xl border-2 transition-all duration-300 cursor-pointer ${i === 0 ? "bg-[#F9F4EB] border-[#B89B6D] shadow-md shadow-tan-50" : "bg-white border-slate-100 hover:border-slate-200"}`}>
                                            <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-5 text-center md:text-left">
                                                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${i === 0 ? "bg-white text-[#B89B6D] shadow-sm" : "bg-slate-50 text-slate-400"}`}>
                                                    <type.icon className="w-5 h-5 md:w-6 md:h-6" />
                                                </div>
                                                <div className="hidden sm:block">
                                                    <p className="text-[11px] md:text-sm font-black text-slate-800">{type.label}</p>
                                                    <p className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase tracking-tighter line-clamp-1">{type.desc}</p>
                                                </div>
                                                <div className="sm:hidden text-center">
                                                    <p className="text-[10px] font-black text-slate-800">{type.label}</p>
                                                </div>
                                                {i === 0 && <div className="hidden sm:flex ml-auto w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#B89B6D] items-center justify-center border-2 border-white"><Check className="w-2.5 h-2.5 md:w-3 md:h-3 text-white" /></div>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4 md:space-y-6">
                                <h3 className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Program Context</h3>
                                <div className="bg-[#F8F9FB] rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-200 p-6 md:p-10 min-h-[200px] md:min-h-[300px] shadow-inner">
                                    <div className="flex flex-wrap items-center gap-4 md:gap-6 border-b border-slate-200/50 pb-4 md:pb-6 mb-6 md:mb-8">
                                        <div className="flex gap-4 md:gap-6">
                                            <span className="text-slate-400 font-black hover:text-[#B89B6D] cursor-pointer transition-all hover:scale-110 text-sm md:text-base">B</span>
                                            <span className="text-slate-400 font-black italic hover:text-[#B89B6D] cursor-pointer transition-all hover:scale-110 text-sm md:text-base">I</span>
                                            <span className="text-slate-400 font-black underline hover:text-[#B89B6D] cursor-pointer transition-all hover:scale-110 text-sm md:text-base">U</span>
                                        </div>
                                        <div className="h-4 w-[1px] bg-slate-200" />
                                        <div className="flex gap-3 md:gap-4">
                                            <MoreHorizontal className="w-4 h-4 md:w-5 md:h-5 text-slate-300 hover:text-slate-800 cursor-pointer transition-colors" />
                                            <ImageIcon className="w-4 h-4 md:w-5 md:h-5 text-slate-300 hover:text-slate-800 cursor-pointer transition-colors" />
                                            <Video className="w-4 h-4 md:w-5 md:h-5 text-slate-300 hover:text-slate-800 cursor-pointer transition-colors" />
                                        </div>
                                    </div>
                                    <p className="text-slate-700 leading-relaxed text-base md:text-xl font-bold max-w-4xl">
                                        {currentModule.useCase}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {currentStep === 2 && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }}
                        className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-200 p-6 md:p-12 shadow-sm min-h-[500px] md:min-h-[600px]"
                    >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 md:gap-6 mb-8 md:mb-12">
                            <div className="flex items-center gap-3 md:gap-4">
                                <span className="bg-[#E9F3FF] text-[#0066FF] text-[9px] md:text-[10px] font-black px-3 md:px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">Page 1 of 1</span>
                                <span className="bg-[#EEF9F1] text-[#28C76F] text-[9px] md:text-[10px] font-black px-3 md:px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">Task P.1</span>
                            </div>
                            <button className="w-full sm:w-auto bg-[#B89B6D] text-white px-5 py-2.5 md:px-6 md:py-3 rounded-xl md:rounded-2xl text-[9px] md:text-[11px] font-black uppercase tracking-widest hover:bg-[#A3885E] transition-all flex items-center justify-center gap-2 shadow-lg shadow-tan-100">
                                <Plus className="w-4 h-4" /> Add Page
                            </button>
                        </div>
                        
                        <div className="flex gap-2 md:gap-3 mb-8 md:mb-12">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-[#1B2B48] text-white flex items-center justify-center text-xs md:text-sm font-black shadow-lg shadow-slate-200">1</div>
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-slate-50 text-slate-300 flex items-center justify-center text-xs md:text-sm font-black border border-slate-100 hover:bg-slate-100 transition-colors cursor-pointer"><Plus className="w-3 h-3 md:w-4 md:h-4" /></div>
                        </div>

                        <div className="bg-[#F9F4EB] rounded-2xl md:rounded-3xl border border-[#B89B6D]/40 p-6 md:p-10 mb-6 md:mb-8 flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden gap-4">
                            <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-[#B89B6D]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                            <div className="relative z-10">
                              <h3 className="text-base md:text-lg font-black text-slate-800 mb-1">Define Optimization Tasks - Day {selectedDay}</h3>
                              <p className="text-[9px] md:text-[11px] text-[#B89B6D] font-extrabold uppercase tracking-widest">Configure logic below</p>
                            </div>
                            <div className="relative z-10 bg-white/50 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-black text-[#B89B6D] border border-[#B89B6D]/10">DRAFT MODE</div>
                        </div>

                        <div className="bg-[#F8F9FB] rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 p-6 md:p-10 shadow-sm flex flex-col gap-6 md:gap-10 relative group border-l-4 md:border-l-8 border-l-[#B89B6D] transition-all hover:shadow-md">
                            <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-6">
                                <p className="text-slate-800 leading-snug font-black text-lg md:text-2xl flex-1 max-w-3xl">
                                    {currentModule.task}
                                </p>
                                <div className="flex gap-4 md:gap-6 shrink-0 w-full md:w-auto">
                                    <button className="flex-1 md:flex-none text-[#0066FF] text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2"><Edit2 className="w-3.5 h-3.5 md:w-4 md:h-4" /> Edit</button>
                                    <button className="flex-1 md:flex-none text-[#FF4D4F] text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2"><Trash2 className="w-3.5 h-3.5 md:w-4 md:h-4" /> Delete</button>
                                </div>
                            </div>
                            
                            <div className="relative">
                              <textarea 
                                  value={userAnswer}
                                  onChange={(e) => setUserAnswer(e.target.value)}
                                  placeholder="Response here..."
                                  className="w-full bg-white border border-slate-200 rounded-2xl md:rounded-[2rem] p-6 md:p-10 text-slate-700 min-h-[180px] md:min-h-[240px] focus:ring-4 focus:ring-[#B89B6D]/10 focus:border-[#B89B6D]/30 focus:outline-none transition-all font-bold text-base md:text-lg shadow-inner resize-none"
                              />
                              <div className="absolute right-6 bottom-6 opacity-5 md:right-8 md:top-8"><Brain className="w-12 h-12 md:w-16 md:h-16 text-slate-900" /></div>
                            </div>

                            <div className="flex items-center justify-between border-t border-slate-200/50 pt-6 md:pt-8 mt-2">
                                <div className="flex items-center gap-2 md:gap-3 text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white px-4 md:px-5 py-2 md:py-3 rounded-xl md:rounded-2xl shadow-sm border border-slate-50">
                                    Weight: <span className="text-[#B89B6D] text-base md:text-lg font-black ml-1 md:ml-2">10.0</span>
                                </div>
                                <div className="flex gap-1.5 md:gap-2">
                                    {[1, 2, 3].map(i => <div key={i} className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-slate-200" />)}
                                </div>
                            </div>
                        </div>

                        <button className="mt-8 md:mt-12 w-full sm:w-auto bg-[#B89B6D] text-white px-8 py-4 md:px-10 md:py-5 rounded-2xl md:rounded-[2rem] text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] hover:bg-[#A3885E] transition-all flex items-center justify-center gap-3 shadow-xl md:shadow-2xl shadow-tan-100">
                             <Plus className="w-4 h-4 md:w-5 md:h-5" /> ADD NEW TASK
                        </button>
                    </motion.div>
                )}

                {currentStep === 3 && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }}
                        className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-200 p-6 md:p-12 shadow-sm space-y-6 md:space-y-10 min-h-[500px] md:min-h-[600px]"
                    >
                        <div>
                          <h2 className="text-xl md:text-3xl font-black text-slate-800 mb-1 md:mb-2">Final Review & Validation</h2>
                          <p className="text-[8px] md:text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] md:tracking-[0.3em]">Program Blueprint Summary</p>
                        </div>
                        
                        <div className="bg-[#F9F4EB]/60 rounded-2xl md:rounded-[2.5rem] border border-[#B89B6D]/20 p-6 md:p-10 overflow-hidden relative shadow-sm">
                             <div className="absolute top-0 right-0 bg-[#B89B6D] px-4 md:px-8 py-1.5 md:py-2.5 text-white text-[8px] md:text-[10px] font-black uppercase rounded-bl-xl md:rounded-bl-[2rem] tracking-[0.2em] shadow-lg">Instructions</div>
                             <p className="text-[8px] md:text-[10px] font-black text-[#B89B6D] mb-4 md:mb-6 uppercase tracking-[0.2em] md:tracking-[0.4em] flex items-center gap-2 md:gap-3">
                                <FileText className="w-3.5 h-3.5 md:w-4 md:h-4" /> Type: <span className="bg-white text-[#0066FF] px-3 md:px-4 py-1 rounded-lg md:rounded-xl ml-1 md:ml-2 border border-slate-100 shadow-sm">TEXTUAL</span>
                             </p>
                             <div className="bg-white/80 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-10 border border-white text-slate-600 text-sm md:text-lg leading-relaxed whitespace-pre-wrap font-bold shadow-sm">
                                {currentModule.useCase}
                             </div>
                        </div>

                        <div className="bg-[#1B2B48]/5 rounded-2xl md:rounded-[2.5rem] border border-slate-200/50 p-6 md:p-10 relative">
                             <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 md:mb-8">
                                <h4 className="text-[8px] md:text-[10px] font-black text-slate-400 border-l-4 border-l-[#B89B6D] pl-3 md:pl-4 uppercase tracking-[0.2em] md:tracking-[0.4em]">Integrated Task (1 Unit)</h4>
                                <span className="bg-white border border-slate-100 text-[#1B2B48] text-[8px] md:text-[10px] font-black px-4 md:px-5 py-1.5 md:py-2 rounded-xl md:rounded-2xl uppercase tracking-tighter shadow-sm">Module P.1</span>
                             </div>
                             <div className="bg-white/90 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-12 border border-white text-slate-900 font-extrabold text-lg md:text-2xl leading-tight shadow-xl">
                                1. {currentModule.task}
                                <div className="mt-6 md:mt-10 pt-6 md:pt-10 border-t-2 border-dashed border-slate-50 text-indigo-900 text-base md:text-xl font-black leading-relaxed">
                                    &ldquo;{userAnswer || "PENDING SUBMISSION"}&rdquo;
                                </div>
                                <div className="mt-6 md:mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                  <div className="text-[8px] md:text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] md:tracking-[0.5em] italic shrink-0">Impact: High</div>
                                  <div className="text-[8px] md:text-[10px] font-black text-[#B89B6D] uppercase bg-[#F9F4EB] px-3 md:px-4 py-1.5 md:py-2 rounded-lg w-full md:w-auto text-center">Score: 10.0</div>
                                </div>
                             </div>
                        </div>

                        {/* Summary Dashboard (Image 4) */}
                        <div className="bg-[#1B2B48] rounded-[1.5rem] md:rounded-[2.5rem] p-8 md:p-12 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                             <div className="relative">
                                <p className="text-2xl md:text-4xl font-black text-indigo-400 mb-1 md:mb-2">01</p>
                                <p className="text-[8px] md:text-[10px] font-black text-white/40 uppercase tracking-[0.2em] md:tracking-[0.4em]">Tasks</p>
                             </div>
                             <div className="relative">
                                <p className="text-2xl md:text-4xl font-black text-indigo-400 mb-1 md:mb-2">01</p>
                                <p className="text-[8px] md:text-[10px] font-black text-white/40 uppercase tracking-[0.2em] md:tracking-[0.4em]">Pages</p>
                             </div>
                             <div className="relative">
                                <p className="text-2xl md:text-4xl font-black text-amber-400 mb-1 md:mb-2">10.0</p>
                                <p className="text-[8px] md:text-[10px] font-black text-white/40 uppercase tracking-[0.2em] md:tracking-[0.4em]">Score</p>
                             </div>
                             <div className="relative">
                                <p className="text-2xl md:text-4xl font-black text-emerald-400 mb-1 md:mb-2 flex items-center justify-center gap-1.5 md:gap-3">
                                    YES <Check className="w-5 h-5 md:w-8 md:h-8" />
                                </p>
                                <p className="text-[8px] md:text-[10px] font-black text-white/40 uppercase tracking-[0.2em] md:tracking-[0.4em]">Ready</p>
                             </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* Global Control Bar (Matching Image 4 Bottom) */}
        <div className="fixed bottom-0 left-0 right-0 lg:left-64 bg-white border-t border-slate-200 px-4 md:px-8 py-4 md:py-6 flex justify-center z-40 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)]">
             <div className="max-w-6xl w-full flex items-center justify-between gap-4">
                <button 
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="p-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl border-2 border-slate-100 text-slate-400 font-black text-[9px] md:text-[10px] uppercase tracking-widest flex items-center gap-2 md:gap-3 hover:bg-slate-50 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
                >
                    <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" /> <span className="hidden sm:inline">Previous Phase</span>
                </button>

                <div className="flex gap-2 md:gap-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className={`h-1.5 md:h-2 rounded-full transition-all duration-500 shadow-sm ${currentStep === i ? "bg-[#1B2B48] w-8 md:w-12" : "bg-slate-100 w-3 md:w-4"}`} />
                    ))}
                </div>

                {currentStep < 3 ? (
                    <button 
                      onClick={nextStep}
                      className="flex-1 sm:flex-none justify-center px-6 md:px-12 py-3.5 md:py-4 rounded-xl md:rounded-2xl bg-[#B89B6D] text-white font-black text-[9px] md:text-[10px] uppercase tracking-widest flex items-center gap-2 md:gap-3 hover:bg-[#A3885E] transition-all shadow-xl shadow-tan-100"
                    >
                        <span className="hidden sm:inline">Advance Phase</span> <span className="sm:hidden">Next</span> <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
                    </button>
                ) : (
                    <button 
                      onClick={handleSave}
                      className="flex-1 sm:flex-none justify-center px-6 md:px-14 py-3.5 md:py-4 rounded-xl md:rounded-2xl bg-[#B89B6D] text-white font-black text-[9px] md:text-[10px] uppercase tracking-widest flex items-center gap-2 md:gap-3 hover:bg-[#A3885E] transition-all shadow-xl shadow-tan-100 uppercase tracking-widest group"
                    >
                        COMMIT <span className="hidden sm:inline">FINAL BLUEPRINT</span> <Check className="w-4 h-4 md:w-5 md:h-5 group-hover:scale-125 transition-transform" />
                    </button>
                )}
             </div>
        </div>

        {/* Floating Curriculum Engine */}
        <div className="fixed bottom-24 right-4 md:bottom-32 md:right-12 z-50">
             <div className="group relative">
                  {/* Badge showing progress */}
                  {totalCompleted > 0 && (
                    <div className="absolute -top-2 -right-2 w-5 h-5 md:w-6 md:h-6 bg-amber-400 rounded-full text-white text-[8px] md:text-[9px] font-black flex items-center justify-center shadow-md z-10">
                      {totalCompleted}
                    </div>
                  )}
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-3xl bg-[#1B2B48] text-white flex items-center justify-center shadow-2xl cursor-pointer peer transition-all duration-500 hover:rotate-12 hover:scale-110">
                      <Brain className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <div className="absolute bottom-full right-0 mb-6 md:mb-8 w-64 md:w-80 bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-200 shadow-[0_20px_80px_-15px_rgba(0,0,0,0.15)] p-6 md:p-8 invisible group-hover:visible transition-all opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 duration-500 overflow-hidden overflow-y-auto max-h-[60vh]">
                      <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-[#B89B6D]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                      
                      {/* Progress Header */}
                      <div className="flex items-center justify-between mb-3">
                        <h5 className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] md:tracking-[0.4em]">Daily Path</h5>
                        <span className="text-[9px] md:text-[10px] font-black text-[#B89B6D]">{totalCompleted}/30</span>
                      </div>
                      
                      {/* Overall Progress Bar */}
                      <div className="bg-slate-100 rounded-full h-1.5 mb-5 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#B89B6D] to-amber-400 rounded-full transition-all duration-700"
                          style={{ width: `${(totalCompleted / 30) * 100}%` }}
                        />
                      </div>
                      
                      <div className="grid grid-cols-5 gap-2 md:gap-2.5 relative z-10">
                          {Array.from({length: 30}, (_, i) => i + 1).map(day => {
                            const isDone = completedDays.includes(day);
                            const isActive = selectedDay === day;
                            return (
                              <button
                                  key={day}
                                  onClick={() => handleDaySelect(day)}
                                  className={`relative w-9 h-9 md:w-11 md:h-11 rounded-lg md:rounded-xl text-[10px] md:text-xs font-black transition-all duration-300 border-2 ${
                                      isActive
                                      ? "bg-[#B89B6D] border-[#B89B6D] text-white shadow-lg scale-110" 
                                      : isDone
                                      ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                                      : "bg-slate-50 border-transparent text-slate-400 hover:bg-slate-100 hover:border-slate-200"
                                  }`}
                              >
                                  {isDone && !isActive ? <Check className="w-3 h-3 md:w-4 md:h-4 mx-auto" /> : day}
                              </button>
                            );
                          })}
                      </div>
                      
                      {isAllComplete && (
                        <Link href="/certificate" className="block mt-5">
                          <div className="bg-gradient-to-r from-amber-400 to-yellow-500 text-white text-[9px] font-black uppercase tracking-widest rounded-xl py-2.5 text-center flex items-center justify-center gap-2 shadow-md">
                            <Trophy className="w-3.5 h-3.5" /> View Certificate
                          </div>
                        </Link>
                      )}
                  </div>
             </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
