"use client";
// CSR: Quiz page — interactive question flow with real-time state

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Brain, Clock } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import QuizQuestion from "@/components/quiz/QuizQuestion";
import QuizResult from "@/components/quiz/QuizResult";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";
import { mockQuiz } from "@/lib/mockData";

export default function QuizPage({ params }: { params: { day: string } }) {
  const day = parseInt(params.day);
  const quiz = mockQuiz;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = quiz.questions[currentIndex];
  const selectedAnswer = answers[currentQuestion.id] ?? null;
  const isLast = currentIndex === quiz.questions.length - 1;
  const allAnswered = quiz.questions.every((q) => answers[q.id]);

  const score = quiz.questions.filter(
    (q) => answers[q.id] === q.correctAnswer
  ).length;
  const passed = score / quiz.questions.length >= 0.7;

  const handleSelect = (answerId: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: answerId }));
  };

  const handleNext = () => {
    if (!isLast) {
      setSubmitted(false);
      setCurrentIndex((i) => i + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleSubmitQuestion = () => {
    setSubmitted(true);
  };

  const handleRetry = () => {
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
    setShowResult(false);
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Link href={`/learn/${day}`}>
            <Button variant="ghost" size="sm" icon={<ArrowLeft className="w-4 h-4" />}>
              Back to Lesson
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-slate-400 font-medium">Day {day} Quiz</span>
          </div>
        </div>

        {!showResult ? (
          <div className="bg-eb-800/60 border border-eb-600/20 rounded-2xl p-6 lg:p-8">
            {/* Quiz progress header */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-sm mb-3">
                <span className="text-slate-400">
                  Question {currentIndex + 1} / {quiz.questions.length}
                </span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  Pass: {quiz.passingScore}%
                </span>
              </div>
              <ProgressBar
                value={((currentIndex + (submitted ? 1 : 0)) / quiz.questions.length) * 100}
                size="sm"
                animated={false}
              />
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
              <QuizQuestion
                key={currentQuestion.id}
                question={currentQuestion}
                questionNumber={currentIndex + 1}
                totalQuestions={quiz.questions.length}
                selectedAnswer={selectedAnswer}
                onSelect={handleSelect}
                submitted={submitted}
              />
            </AnimatePresence>

            {/* Actions */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-eb-600/20">
              <Button
                variant="ghost"
                size="md"
                disabled={currentIndex === 0}
                icon={<ArrowLeft className="w-4 h-4" />}
                onClick={() => { setSubmitted(false); setCurrentIndex((i) => i - 1); }}
              >
                Previous
              </Button>

              {!submitted ? (
                <Button
                  variant="primary"
                  size="md"
                  disabled={!selectedAnswer}
                  onClick={handleSubmitQuestion}
                >
                  Submit Answer
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="md"
                  iconRight={<ArrowRight className="w-4 h-4" />}
                  onClick={handleNext}
                >
                  {isLast ? "See Results" : "Next Question"}
                </Button>
              )}
            </div>

            {/* Answer dots */}
            <div className="flex items-center justify-center gap-2 mt-5">
              {quiz.questions.map((q, i) => (
                <div
                  key={q.id}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === currentIndex
                      ? "bg-blue-400 w-4"
                      : answers[q.id]
                      ? "bg-emerald-500"
                      : "bg-eb-600"
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-eb-800/60 border border-eb-600/20 rounded-2xl p-6 lg:p-10">
            <QuizResult
              score={score}
              total={quiz.questions.length}
              passed={passed}
              dayNumber={day}
              onRetry={handleRetry}
            />
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
