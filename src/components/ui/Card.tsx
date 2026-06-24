"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type CardVariant = "dark" | "glass" | "glow" | "bordered" | "flat";

interface CardProps {
  variant?: CardVariant;
  hover?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  animate?: boolean;
}

const variantStyles: Record<CardVariant, string> = {
  dark: "bg-eb-800 border border-eb-600/20",
  glass: "bg-white/5 backdrop-blur-md border border-white/10",
  glow: "bg-eb-800 border border-blue-500/20 shadow-lg shadow-blue-500/5",
  bordered: "bg-eb-800/50 border border-eb-600/40",
  flat: "bg-eb-800/30",
};

export default function Card({
  variant = "dark",
  hover = false,
  className,
  children,
  onClick,
  animate = false,
}: CardProps) {
  const Wrapper = animate ? motion.div : "div";

  const motionProps = animate
    ? {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5 },
      }
    : {};

  return (
    <Wrapper
      className={cn(
        "rounded-2xl p-6 transition-all duration-300",
        variantStyles[variant],
        hover &&
          "cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-500/30",
        className
      )}
      onClick={onClick}
      {...motionProps}
    >
      {children}
    </Wrapper>
  );
}

// Sub-components
export function CardHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mb-4", className)}>{children}</div>;
}

export function CardTitle({ className, children }: { className?: string; children: React.ReactNode }) {
  return <h3 className={cn("text-lg font-semibold text-white", className)}>{children}</h3>;
}

export function CardDescription({ className, children }: { className?: string; children: React.ReactNode }) {
  return <p className={cn("text-sm text-slate-400 mt-1", className)}>{children}</p>;
}

export function CardContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn(className)}>{children}</div>;
}

export function CardFooter({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mt-4 pt-4 border-t border-eb-600/20", className)}>{children}</div>;
}
