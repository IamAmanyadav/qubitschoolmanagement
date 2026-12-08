"use client";

import React from "react";
import Link from "next/link";
import {
  Users,
  BookOpen,
  CreditCard,
  AlertCircle,
  CalendarCheck,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
} from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Card, Badge, Skeleton } from "@/components/ui/primitives";
import { formatCurrency } from "@/lib/utils";
import {
  ATTENDANCE_CHART_DATA,
  ENROLLMENT_CHART_DATA,
  FEE_COLLECTION_CHART_DATA,
  TODAY_DATE,
  UPCOMING_EVENTS,
} from "@/lib/mock-data";
import {
  AttendanceChart,
  EnrollmentChart,
  FeeCollectionChart,
} from "@/components/charts/AnalyticsCharts";

export default function AdminDashboardPage() {
  const { isHydrated, students, teachers, fees, attendance, activities } =
    useEduManage();

  const totalCollected = fees.reduce((acc, f) => acc + f.paidAmount, 0);
  const totalPending = fees.reduce(
    (acc, f) => acc + Math.max(0, f.totalAmount - f.paidAmount),
    0
  );
  const todayRecords = attendance.filter((a) => a.date === TODAY_DATE);
  const presentToday = todayRecords.filter(
    (a) => a.status === "Present" || a.status === "Late"
  ).length;
  const attendancePct =
    todayRecords.length > 0
      ? Math.round((presentToday / todayRecords.length) * 100)
      : 94;

  const pendingFeeItems = fees.filter((f) => f.status !== "Paid").slice(0, 4);

  if (!isHydrated) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
        <Skeleton className="h-72 w-full" />
      </div>
    );
  }

  const summaryCards = [
    {
      label: "Total Students",
      value: students.length.toString(),
      sub: "Across Grades 8–10",
      icon: Users,
      href: "/admin/students",
    },
    {
      label: "Total Teachers",
      value: teachers.length.toString(),
      sub: `${teachers.filter((t) => t.status === "Active").length} active faculty`,
      icon: BookOpen,
      href: "/admin/teachers",
    },
    {
      label: "Fees Collected",
      value: formatCurrency(totalCollected),
      sub: "Current academic cycle",
      icon: CreditCard,
      href: "/admin/fees",
    },
    {
      label: "Pending Fees",
      value: formatCurrency(totalPending),
      sub: `${fees.filter((f) => f.status !== "Paid").length} accounts due`,
      icon: AlertCircle,
      href: "/admin/fees",
    },
    {
      label: "Today's Attendance",
      value: `${attendancePct}%`,
      sub: `${presentToday}/${todayRecords.length} marked present`,
      icon: CalendarCheck,
      href: "/admin/attendance",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            School Administration Overview
          </h2>
          <p className="text-sm text-[#64748B]">
            Real-time snapshot of enrollment, attendance, and fee operations.
          </p>
        </div>
        <span className="text-xs font-medium text-[#64748B] bg-white border border-[#E2E8F0] px-3 py-1.5 rounded-lg self-start sm:self-auto">
          Academic Year 2026–2027
        </span>
      </div>

      {/* 5 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.label} href={card.href} className="group">
              <Card className="p-4 h-full hover:border-[#2563EB]/50 transition-all">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-[10px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#2563EB] transition-colors" />
                </div>
                <p className="mt-3 text-xs font-medium text-[#64748B]">
                  {card.label}
                </p>
                <p className="mt-1 text-2xl font-bold text-[#111827]">
                  {card.value}
                </p>
                <p className="mt-1 text-[11px] text-[#64748B]">{card.sub}</p>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#111827]">
                Student Enrollment
              </h3>
              <p className="text-xs text-[#64748B]">6-month growth trajectory</p>
            </div>
            <Badge variant="success">+13.2%</Badge>
          </div>
          <EnrollmentChart data={ENROLLMENT_CHART_DATA} />
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#111827]">
                Attendance Analytics
              </h3>
              <p className="text-xs text-[#64748B]">Weekly present vs absent %</p>
            </div>
            <Badge variant="default">This Week</Badge>
          </div>
          <AttendanceChart data={ATTENDANCE_CHART_DATA} />
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#111827]">
                Fee Collection
              </h3>
              <p className="text-xs text-[#64748B]">Collected vs pending (₹)</p>
            </div>
            <Badge variant="info">Term 2</Badge>
          </div>
          <FeeCollectionChart data={FEE_COLLECTION_CHART_DATA} />
        </Card>
      </div>

      {/* Bottom 3 Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#111827]">
              Recent Activities
            </h3>
            <span className="text-xs text-[#64748B]">Live log</span>
          </div>
          <div className="space-y-3.5">
            {activities.slice(0, 5).map((act) => (
              <div
                key={act.id}
                className="flex items-start gap-3 pb-3 border-b border-[#E2E8F0] last:border-0 last:pb-0"
              >
                <span className="w-2 h-2 rounded-full bg-[#2563EB] mt-1.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#111827]">
                    {act.title}
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5 truncate">
                    {act.description}
                  </p>
                  <p className="text-[11px] text-[#94A3B8] mt-0.5">
                    {act.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Pending Fee Notifications */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#111827]">
              Pending Fee Notifications
            </h3>
            <Link
              href="/admin/fees"
              className="text-xs font-medium text-[#2563EB] hover:underline"
            >
              Manage all
            </Link>
          </div>
          <div className="space-y-3">
            {pendingFeeItems.length === 0 ? (
              <p className="text-xs text-[#64748B]">All student fees are settled!</p>
            ) : (
              pendingFeeItems.map((fee) => (
                <div
                  key={fee.id}
                  className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#111827] truncate">
                      {fee.studentName}
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      {fee.classGrade} - {fee.section} &bull; Due {fee.dueDate}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-[#111827]">
                      {formatCurrency(fee.totalAmount - fee.paidAmount)}
                    </p>
                    <Badge
                      variant={fee.status === "Overdue" ? "danger" : "warning"}
                      className="mt-1"
                    >
                      {fee.status}
                    </Badge>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Upcoming Events */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#111827]">
              Upcoming Events
            </h3>
            <Calendar className="w-4 h-4 text-[#64748B]" />
          </div>
          <div className="space-y-3">
            {UPCOMING_EVENTS.map((evt) => (
              <div
                key={evt.id}
                className="p-3 rounded-[10px] border border-[#E2E8F0] hover:border-[#2563EB]/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#111827]">
                    {evt.title}
                  </p>
                  <Badge variant="default">{evt.type}</Badge>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#64748B]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {evt.date} ({evt.time})
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {evt.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

