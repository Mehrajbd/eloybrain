// SSR: Day-wise learning page — server renders lesson content
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, BookOpen, Brain, ChevronRight } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { mockLesson } from "@/lib/mockData";

interface PageProps {
  params: { day: string };
}

// In production: fetch lesson by programId + dayNumber from DB
async function getLesson(day: number) {
  if (day < 1 || day > 30) return null;
  return { ...mockLesson, dayNumber: day };
}

export async function generateMetadata({ params }: PageProps) {
  const day = parseInt(params.day);
  return { title: `Day ${day} — ${mockLesson.title}` };
}

export default async function LearnDayPage({ params }: PageProps) {
  const day = parseInt(params.day);
  if (isNaN(day)) notFound();

  const lesson = await getLesson(day);
  if (!lesson) notFound();

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto p-6 lg:p-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-400">AI Fundamentals</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white font-medium">Day {day}</span>
        </nav>

        {/* Header */}
        <div className="bg-gradient-to-br from-blue-900/30 via-eb-800 to-eb-800 border border-blue-500/20 rounded-2xl p-7 mb-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge variant="blue">DAY {day} OF 30</Badge>
                <Badge variant="gray"><Clock className="w-3 h-3 inline mr-1" />{lesson.estimatedMinutes} min</Badge>
                <Badge variant="green" dot>AI Learning</Badge>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">{lesson.title}</h1>
              <p className="text-slate-400">{lesson.subtitle}</p>
            </div>
            <div className="hidden lg:flex w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
              <Brain className="w-7 h-7 text-white" />
            </div>
          </div>
        </div>

        <div className="space-y-7">
          {/* Why This Matters */}
          <section className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-2xl">💡</span> Why This Matters
            </h2>
            <p className="text-slate-300 leading-relaxed">{lesson.whyItMatters}</p>
          </section>

          {/* What You'll Learn */}
          <section className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-400" /> What You&apos;ll Learn
            </h2>
            <ul className="space-y-3">
              {lesson.whatYouLearn.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Step-by-step Lesson */}
          <section>
            <h2 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
              <span className="text-2xl">📖</span> Today&apos;s Lesson
            </h2>
            <div className="space-y-4">
              {lesson.steps.map((step) => (
                <div
                  key={step.step}
                  className="bg-eb-800/50 border border-eb-600/20 rounded-2xl p-6 hover:border-blue-500/20 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-xl bg-blue-600/20 border border-blue-500/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-blue-300">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-slate-300 text-sm leading-relaxed">{step.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Navigation + Quiz CTA */}
          <div className="bg-gradient-to-br from-emerald-900/20 to-eb-800 border border-emerald-500/20 rounded-2xl p-6">
            <h3 className="font-bold text-white text-lg mb-2">✅ Ready for the Quiz?</h3>
            <p className="text-slate-400 text-sm mb-5">
              Pass the 5-question quiz with 70%+ to unlock Day {day + 1}.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Link href={`/quiz/${day}`} className="flex-1 sm:flex-none">
                <Button variant="success" size="lg" fullWidth iconRight={<ArrowRight className="w-4 h-4" />}>
                  Start Quiz — Day {day}
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="ghost" size="lg" icon={<ArrowLeft className="w-4 h-4" />}>
                  Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
