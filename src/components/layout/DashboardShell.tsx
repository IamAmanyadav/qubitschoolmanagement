"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  GraduationCap,
  LogOut,
  Menu,
  RotateCcw,
  ShieldCheck,
  User,
  Users,
  X,
  Check,
  BookOpen,
} from "lucide-react";
import { UserRole } from "@/lib/types";
import { useEduManage } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Avatar, Badge } from "@/components/ui/primitives";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface DashboardShellProps {
  role: UserRole;
  navItems: NavItem[];
  userName: string;
  userSubtitle: string;
  userInitials: string;
  children: React.ReactNode;
}

const ROLE_META: Record<
  UserRole,
  { label: string; badge: string; home: string }
> = {
  admin: { label: "Admin Portal", badge: "Administrator", home: "/admin/dashboard" },
  teacher: { label: "Teacher Portal", badge: "Faculty", home: "/teacher/dashboard" },
  parent: { label: "Parent Portal", badge: "Parent", home: "/parent/dashboard" },
};

export function DashboardShell({
  role,
  navItems,
  userName,
  userSubtitle,
  userInitials,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { notifications, markNotificationRead, markAllNotificationsRead, resetDemoData } =
    useEduManage();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const roleNotifications = notifications.filter(
    (n) => n.role === role || n.role === "all"
  );
  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const activeNav = navItems.find((item) => pathname === item.href);

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#0F172A] text-white">
      {/* Brand */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800/80">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-[9px] bg-[#2563EB] flex items-center justify-center shadow-[0_4px_12px_rgba(37,99,235,0.4)]">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <div className="leading-none">
            <span className="font-editorial text-base tracking-wide text-white block">
              EDUMANAGE
            </span>
            <span className="text-[9px] font-mono uppercase tracking-[0.18em] text-slate-400">
              {ROLE_META[role].label}
            </span>
          </div>
        </Link>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Navigation
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-[#2563EB] text-white shadow-[0_6px_16px_-4px_rgba(37,99,235,0.45)]"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/70"
              )}
            >
              <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-white" : "text-slate-400")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Role Switcher Footer */}
      <div className="p-3 border-t border-slate-800/80 space-y-2">
        <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Switch Demo Role
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {(["admin", "teacher", "parent"] as UserRole[]).map((r) => (
            <button
              key={r}
              onClick={() => {
                setMobileOpen(false);
                router.push(ROLE_META[r].home);
              }}
              className={cn(
                "px-2 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors cursor-pointer",
                r === role
                  ? "bg-slate-800 text-white border border-slate-700"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF]/55 to-[#F8FAFC] overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 fixed inset-y-0 left-0 z-30">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F172A]/60 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-[80vw] h-full shadow-2xl">
            {SidebarContent}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-20 h-16 bg-white/80 backdrop-blur-xl border-b border-[#E2E8F0]/60 shadow-[0_4px_20px_-6px_rgba(37,99,235,0.08)] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#64748B] hover:text-[#111827] hover:bg-[#F1F5F9]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <h1 className="font-editorial text-lg sm:text-xl font-normal text-[#0F172A] truncate">
                  {activeNav?.label || "Dashboard"}
                </h1>
                <Badge variant="default" className="hidden sm:inline-flex">
                  {ROLE_META[role].badge}
                </Badge>
              </div>
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2 rounded-[10px] border border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#111827] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-[#E2E8F0] rounded-[12px] shadow-xl overflow-hidden z-40">
                  <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#111827]">
                      Notifications
                    </span>
                    {unreadCount > 0 && (
                      <button
                        onClick={() => markAllNotificationsRead(role)}
                        className="text-xs font-medium text-[#2563EB] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="w-3 h-3" /> Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-[#E2E8F0]">
                    {roleNotifications.length === 0 ? (
                      <p className="p-4 text-xs text-[#64748B] text-center">
                        No notifications yet.
                      </p>
                    ) : (
                      roleNotifications.map((n) => (
                        <button
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          className={cn(
                            "w-full text-left px-4 py-3 hover:bg-[#F8FAFC] transition-colors cursor-pointer",
                            !n.read && "bg-[#EFF6FF]/40"
                          )}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-semibold text-[#111827]">
                              {n.title}
                            </p>
                            {!n.read && (
                              <span className="w-2 h-2 rounded-full bg-[#2563EB] mt-1 shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-[#64748B] mt-0.5 line-clamp-2">
                            {n.description}
                          </p>
                          <p className="text-[11px] text-[#94A3B8] mt-1">
                            {n.time}
                          </p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen((o) => !o)}
                className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1.5 rounded-[10px] border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                <Avatar initials={userInitials} className="w-7 h-7" />
                <div className="hidden md:block text-left">
                  <p className="text-xs font-semibold text-[#111827] leading-none">
                    {userName}
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5 leading-none">
                    {userSubtitle}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#64748B]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-[#E2E8F0] rounded-[12px] shadow-xl overflow-hidden z-40 py-1.5">
                  <div className="px-3.5 py-2 border-b border-[#E2E8F0]">
                    <p className="text-xs font-semibold text-[#111827]">
                      {userName}
                    </p>
                    <p className="text-[11px] text-[#64748B]">{userSubtitle}</p>
                  </div>
                  <div className="py-1 border-b border-[#E2E8F0]">
                    <p className="px-3.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                      Quick Role Switch
                    </p>
                    <button
                      onClick={() => {
                        setProfileOpen(false);
                        router.push("/admin/dashboard");
                      }}
                      className="w-full px-3.5 py-1.5 text-left text-xs text-[#111827] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" /> Admin Dashboard
                    </button>
                    <button
                      onClick={() => {
                        setProfileOpen(false);
                        router.push("/teacher/dashboard");
                      }}
                      className="w-full px-3.5 py-1.5 text-left text-xs text-[#111827] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#2563EB]" /> Teacher Dashboard
                    </button>
                    <button
                      onClick={() => {
                        setProfileOpen(false);
                        router.push("/parent/dashboard");
                      }}
                      className="w-full px-3.5 py-1.5 text-left text-xs text-[#111827] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer"
                    >
                      <Users className="w-3.5 h-3.5 text-[#2563EB]" /> Parent Dashboard
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      resetDemoData();
                      setProfileOpen(false);
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs text-[#64748B] hover:text-[#111827] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
                  </button>
                  <Link
                    href="/"
                    onClick={() => setProfileOpen(false)}
                    className="w-full px-3.5 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Back to Landing Page
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="dashboard-content flex-1 p-4 sm:p-6 lg:p-8 w-full min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}

