import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-[0_4px_14px_-2px_rgba(37,99,235,0.32)] border border-transparent",
    secondary: "bg-[#0F172A] text-white hover:bg-[#1E293B] shadow-sm border border-transparent",
    outline: "bg-white/80 backdrop-blur-md text-[#111827] border border-[#E2E8F0]/80 hover:bg-white hover:border-[#2563EB]/40 shadow-[0_2px_8px_-2px_rgba(37,99,235,0.06)]",
    ghost: "bg-transparent text-[#64748B] hover:text-[#111827] hover:bg-[#EFF6FF]/60",
    danger: "bg-rose-600 text-white hover:bg-rose-700 shadow-sm border border-transparent",
  };

  const sizes = {
    sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
    md: "h-10 px-4 text-sm rounded-[10px] gap-2",
    lg: "h-11 px-5 text-sm rounded-[12px] gap-2",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "bg-white/75 backdrop-blur-xl border-0 rounded-[12px] shadow-[0_6px_24px_-6px_rgba(37,99,235,0.10)] transition-all duration-200 hover:bg-white/90 hover:shadow-[0_12px_32px_-6px_rgba(37,99,235,0.16)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info" | "neutral";
  className?: string;
}) {
  const variants = {
    default: "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    danger: "bg-rose-50 text-rose-700 border-rose-200",
    info: "bg-sky-50 text-sky-700 border-sky-200",
    neutral: "bg-slate-100 text-[#64748B] border-[#E2E8F0]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Avatar({
  initials,
  className,
}: {
  initials: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB] font-semibold text-xs border border-[#DBEAFE] shrink-0",
        className
      )}
    >
      {initials}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-slate-200/70", className)} />;
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full h-10 px-3 text-sm bg-white/85 backdrop-blur-sm border border-[#E2E8F0]/80 rounded-[10px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-colors",
        className
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-10 px-3 text-sm bg-white/85 backdrop-blur-sm border border-[#E2E8F0]/80 rounded-[10px] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-colors cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

