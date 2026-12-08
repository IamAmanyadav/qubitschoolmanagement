import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateGrade(percentage: number): {
  grade: string;
  label: string;
  color: string;
} {
  if (percentage >= 90) return { grade: "A+", label: "Outstanding", color: "text-emerald-700 bg-emerald-50 border-emerald-200" };
  if (percentage >= 80) return { grade: "A", label: "Excellent", color: "text-blue-700 bg-blue-50 border-blue-200" };
  if (percentage >= 70) return { grade: "B+", label: "Very Good", color: "text-sky-700 bg-sky-50 border-sky-200" };
  if (percentage >= 60) return { grade: "B", label: "Good", color: "text-amber-700 bg-amber-50 border-amber-200" };
  if (percentage >= 50) return { grade: "C", label: "Average", color: "text-orange-700 bg-orange-50 border-orange-200" };
  return { grade: "F", label: "Needs Improvement", color: "text-rose-700 bg-rose-50 border-rose-200" };
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

