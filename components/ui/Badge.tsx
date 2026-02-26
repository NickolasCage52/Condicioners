"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "terracotta";
  className?: string;
}

const badgeVariants = {
  default: "bg-sand-100 text-sand-800",
  accent: "bg-accent/10 text-accent-dark",
  terracotta: "bg-terracotta-50 text-terracotta-700",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
