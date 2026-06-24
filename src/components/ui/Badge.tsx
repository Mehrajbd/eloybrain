import { cn } from "@/lib/utils";

type BadgeVariant = "blue" | "green" | "amber" | "red" | "purple" | "gray" | "cyan";

interface BadgeProps {
  variant?: BadgeVariant;
  size?: "sm" | "md";
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  blue: "bg-blue-500/15 text-blue-300 border-blue-500/25",
  green: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
  amber: "bg-amber-500/15 text-amber-300 border-amber-500/25",
  red: "bg-red-500/15 text-red-300 border-red-500/25",
  purple: "bg-purple-500/15 text-purple-300 border-purple-500/25",
  gray: "bg-slate-500/15 text-slate-300 border-slate-500/25",
  cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
};

const dotStyles: Record<BadgeVariant, string> = {
  blue: "bg-blue-400",
  green: "bg-emerald-400",
  amber: "bg-amber-400",
  red: "bg-red-400",
  purple: "bg-purple-400",
  gray: "bg-slate-400",
  cyan: "bg-cyan-400",
};

export default function Badge({
  variant = "blue",
  size = "sm",
  children,
  className,
  dot = false,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-medium border rounded-full",
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm",
        variantStyles[variant],
        className
      )}
    >
      {dot && (
        <span className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", dotStyles[variant])} />
      )}
      {children}
    </span>
  );
}
