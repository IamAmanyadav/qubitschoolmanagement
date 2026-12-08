"use client";

import React from "react";
import {
  LayoutDashboard,
  User,
  CalendarCheck,
  Award,
  BookMarked,
  CalendarDays,
  CreditCard,
  Users,
  MessageSquare,
  UserCircle,
} from "lucide-react";
import { DashboardShell, NavItem } from "@/components/layout/DashboardShell";

const PARENT_NAV: NavItem[] = [
  { label: "Overview", href: "/parent/dashboard", icon: LayoutDashboard },
  { label: "My Child", href: "/parent/child", icon: User },
  { label: "Subjects & Syllabus", href: "/parent/subjects", icon: BookMarked },
  { label: "Timetable", href: "/parent/timetable", icon: CalendarDays },
  { label: "Attendance", href: "/parent/attendance", icon: CalendarCheck },
  { label: "Academic Performance", href: "/parent/marks", icon: Award },
  { label: "Fees", href: "/parent/fees", icon: CreditCard },
  { label: "PTM & Meetings", href: "/parent/ptm", icon: Users },
  { label: "Reviews", href: "/parent/reviews", icon: MessageSquare },
  { label: "Profile", href: "/parent/profile", icon: UserCircle },
];

export default function ParentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      role="parent"
      navItems={PARENT_NAV}
      userName="Rajesh Sharma"
      userSubtitle="parent@edumanage.demo"
      userInitials="RS"
    >
      {children}
    </DashboardShell>
  );
}

