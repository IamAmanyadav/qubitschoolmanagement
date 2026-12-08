"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, BookOpen, Users, ArrowRight, Lock, Mail } from "lucide-react";
import { Modal } from "@/components/ui/overlays";
import { Button, Input } from "@/components/ui/primitives";
import { useEduManage } from "@/lib/store";

const DEMO_ACCOUNTS = [
  {
    role: "Admin",
    email: "admin@edumanage.demo",
    pass: "admin123",
    route: "/admin/dashboard",
    icon: ShieldCheck,
    desc: "Full school oversight & analytics",
  },
  {
    role: "Teacher",
    email: "teacher@edumanage.demo",
    pass: "teacher123",
    route: "/teacher/dashboard",
    icon: BookOpen,
    desc: "Classes, attendance, marks & PTMs",
  },
  {
    role: "Parent",
    email: "parent@edumanage.demo",
    pass: "parent123",
    route: "/parent/dashboard",
    icon: Users,
    desc: "Child progress, fees & reviews",
  },
];

export function DemoLoginModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const { addToast } = useEduManage();
  const [email, setEmail] = useState("admin@edumanage.demo");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const matched = DEMO_ACCOUNTS.find(
      (acc) =>
        acc.email.toLowerCase() === email.trim().toLowerCase() &&
        acc.pass === password
    );
    if (!matched) {
      setError("Invalid demo credentials. Select one of the quick demo accounts below.");
      return;
    }
    addToast({
      title: `Signed in as ${matched.role}`,
      description: `Welcome to the ${matched.role} Portal.`,
      variant: "success",
    });
    onClose();
    router.push(matched.route);
  };

  const quickLogin = (acc: (typeof DEMO_ACCOUNTS)[number]) => {
    setEmail(acc.email);
    setPassword(acc.pass);
    addToast({
      title: `Signed in as ${acc.role}`,
      description: `Redirecting to ${acc.role} Dashboard...`,
      variant: "success",
    });
    onClose();
    router.push(acc.route);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Sign in to EduManage Demo"
      description="Frontend demonstration mode — click any role card or use the demo credentials below."
      maxWidth="max-w-lg"
    >
      <div className="space-y-5">
        {/* Quick Role Cards */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2.5">
            One-Click Demo Access
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {DEMO_ACCOUNTS.map((acc) => {
              const Icon = acc.icon;
              return (
                <button
                  key={acc.role}
                  type="button"
                  onClick={() => quickLogin(acc)}
                  className="p-3 rounded-[10px] border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF]/50 text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <Icon className="w-4 h-4 text-[#2563EB]" />
                    <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#2563EB] transition-colors" />
                  </div>
                  <p className="text-sm font-semibold text-[#111827]">{acc.role}</p>
                  <p className="text-[11px] text-[#64748B] mt-0.5 leading-snug">
                    {acc.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative flex items-center">
          <div className="flex-grow border-t border-[#E2E8F0]" />
          <span className="shrink mx-3 text-xs text-[#94A3B8]">
            or sign in with demo credentials
          </span>
          <div className="flex-grow border-t border-[#E2E8F0]" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-[#111827] mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3" />
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9"
                placeholder="admin@edumanage.demo"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#111827] mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3" />
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-9"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[10px] p-3 text-[11px] text-[#64748B] space-y-1">
            <p className="font-semibold text-[#111827]">Demo Credentials:</p>
            <p>Admin: <code className="text-[#2563EB]">admin@edumanage.demo</code> / <code>admin123</code></p>
            <p>Teacher: <code className="text-[#2563EB]">teacher@edumanage.demo</code> / <code>teacher123</code></p>
            <p>Parent: <code className="text-[#2563EB]">parent@edumanage.demo</code> / <code>parent123</code></p>
          </div>

          <Button type="submit" className="w-full" size="lg">
            Sign In to Dashboard
          </Button>
        </form>
      </div>
    </Modal>
  );
}

