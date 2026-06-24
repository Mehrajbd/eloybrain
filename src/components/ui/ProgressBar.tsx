"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number; // 0-100
  max?: number;
  size?: "xs" | "sm" | "md" | "lg";
  color?: "blue" | "green" | "amber" | "purple" | "gradient";
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
  className?: string;
}

const sizeStyles = {
  xs: "h-1",
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

const colorStyles = {
  blue: "bg-blue-500",
  green: "bg-emerald-500",
  amber: "bg-amber-500",
  purple: "bg-purple-500",
  gradient: "bg-gradient-to-r from-blue-500 via-sky-500 to-cyan-500",
};

export default function ProgressBar({
  value,
  max = 100,
  size = "sm",
  color = "gradient",
  showLabel = false,
  label,
  animated = true,
  className,
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={cn("w-full", className)}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-xs text-slate-400">{label}</span>}
          {showLabel && (
            <span className="text-xs font-medium text-slate-300">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}

      <div
        className={cn(
          "w-full rounded-full bg-eb-700 overflow-hidden",
          sizeStyles[size]
        )}
      >
        {animated ? (
          <motion.div
            className={cn("h-full rounded-full", colorStyles[color])}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          />
        ) : (
          <div
            className={cn("h-full rounded-full", colorStyles[color])}
            style={{ width: `${percentage}%` }}
          />
        )}
      </div>
    </div>
  );
}
