"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import type { QuizQuestion as QuizQuestionType } from "@/types";
import { cn } from "@/lib/utils";

interface QuizQuestionProps {
  question: QuizQuestionType;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  onSelect: (answerId: string) => void;
  submitted: boolean;
}

export default function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelect,
  submitted,
}: QuizQuestionProps) {
  const isCorrect = submitted && selectedAnswer === question.correctAnswer;
  const isWrong = submitted && selectedAnswer && selectedAnswer !== question.correctAnswer;

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
      className="w-full"
    >
      {/* Question header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-slate-400 mb-3">
          <span className="font-medium text-blue-300">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-eb-600">·</span>
          <span className="capitalize">{question.type.replace("-", " ")}</span>
        </div>
        <h2 className="text-xl font-semibold text-white leading-snug">
          {question.question}
        </h2>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question.options?.map((option) => {
          const isSelected = selectedAnswer === option.id;
          const isCorrectOption = submitted && option.id === question.correctAnswer;
          const isWrongSelected = submitted && isSelected && option.id !== question.correctAnswer;

          return (
            <motion.button
              key={option.id}
              whileHover={submitted ? {} : { scale: 1.01 }}
              whileTap={submitted ? {} : { scale: 0.99 }}
              onClick={() => !submitted && onSelect(option.id)}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-200",
                submitted
                  ? isCorrectOption
                    ? "bg-emerald-500/15 border-emerald-500/40 cursor-default"
                    : isWrongSelected
                    ? "bg-red-500/15 border-red-500/40 cursor-default"
                    : "bg-eb-750/30 border-eb-600/20 opacity-50 cursor-default"
                  : isSelected
                  ? "bg-blue-500/15 border-blue-500/40"
                  : "bg-eb-750/40 border-eb-600/20 hover:border-blue-500/30 hover:bg-blue-500/5 cursor-pointer"
              )}
            >
              {/* Circle indicator */}
              <div className="flex-shrink-0">
                {submitted && isCorrectOption ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : submitted && isWrongSelected ? (
                  <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold">✕</div>
                ) : isSelected ? (
                  <div className="w-5 h-5 rounded-full border-2 border-blue-400 bg-blue-500 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                ) : (
                  <Circle className="w-5 h-5 text-slate-500" />
                )}
              </div>

              {/* Option label */}
              <span
                className={cn(
                  "text-sm font-medium",
                  submitted && isCorrectOption
                    ? "text-emerald-300"
                    : submitted && isWrongSelected
                    ? "text-red-300"
                    : isSelected
                    ? "text-blue-200"
                    : "text-slate-300"
                )}
              >
                <span className="text-xs text-slate-500 mr-2 uppercase font-bold">{option.id}.</span>
                {option.text}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Explanation (after submit) */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "mt-4 p-4 rounded-xl border text-sm",
            isCorrect
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-200"
              : "bg-amber-500/10 border-amber-500/20 text-amber-200"
          )}
        >
          <p className="font-semibold mb-1">{isCorrect ? "✅ Correct!" : "❌ Not quite"}</p>
          <p className="text-slate-300">{question.explanation}</p>
        </motion.div>
      )}
    </motion.div>
  );
}
