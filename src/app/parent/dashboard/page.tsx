"use client";

import React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Award,
  CreditCard,
  Users,
  ArrowUpRight,
  Bell,
  Megaphone,
} from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Avatar, Badge, Card } from "@/components/ui/primitives";
import { formatCurrency } from "@/lib/utils";

export default function ParentDashboardPage() {
  const { students, marks, fees, ptms, notifications, notices } = useEduManage();
  const parentNotices = notices.filter(
    (n) => n.audience === "All" || n.audience === "Parents"
  );
  const child = students.find((s) => s.id === "STU-1001") || students[0];

  const childMarks = marks.filter(
    (m) => m.studentId === child?.id && m.examType === "Mid-Term"
  );
  const avgPct =
    childMarks.length > 0
      ? Math.round(
          childMarks.reduce(
            (sum, m) => sum + (m.marksObtained / m.maxMarks) * 100,
            0
          ) / childMarks.length
        )
      : 90;

  const childFee = fees.find((f) => f.studentId === child?.id);
  const pendingAmount = childFee
    ? Math.max(0, childFee.totalAmount - childFee.paidAmount)
    : 0;

  const upcomingPtm = ptms.find(
    (p) => p.studentId === child?.id && p.status === "Scheduled"
  );
  const parentNotifs = notifications.filter(
    (n) => n.role === "parent" || n.role === "all"
  );

  if (!child) return null;

  return (
    <div className="space-y-6">
      {/* Child Banner */}
      <Card className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar initials={child.avatar} className="w-14 h-14 text-base" />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-[#111827]">{child.name}</h2>
              <Badge variant="default">
                {child.classGrade} - {child.section}
              </Badge>
            </div>
            <p className="text-xs text-[#64748B] mt-0.5">
              Student ID: {child.id} &bull; Roll #{child.rollNumber}
            </p>
          </div>
        </div>
        <Link
          href="/parent/child"
          className="text-xs font-semibold text-[#2563EB] hover:underline flex items-center gap-1"
        >
          View Full Profile <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </Card>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/parent/attendance" className="group">
          <Card className="p-4 h-full hover:border-[#2563EB]/50 transition-all">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-[10px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                <CalendarCheck className="w-4 h-4" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#2563EB]" />
            </div>
            <p className="mt-3 text-xs text-[#64748B]">Attendance</p>
            <p className="mt-1 text-2xl font-bold text-[#111827]">
              {child.attendancePercentage}%
            </p>
            <p className="mt-1 text-[11px] text-emerald-600 font-medium">
              Above 90% target
            </p>
          </Card>
        </Link>

        <Link href="/parent/marks" className="group">
          <Card className="p-4 h-full hover:border-[#2563EB]/50 transition-all">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-[10px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#2563EB]" />
            </div>
            <p className="mt-3 text-xs text-[#64748B]">Recent Exam Result</p>
            <p className="mt-1 text-2xl font-bold text-[#111827]">{avgPct}%</p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              Mid-Term Average ({childMarks.length} subjects)
            </p>
          </Card>
        </Link>

        <Link href="/parent/fees" className="group">
          <Card className="p-4 h-full hover:border-[#2563EB]/50 transition-all">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-[10px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                <CreditCard className="w-4 h-4" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#2563EB]" />
            </div>
            <p className="mt-3 text-xs text-[#64748B]">Pending Fees</p>
            <p className="mt-1 text-2xl font-bold text-[#111827]">
              {formatCurrency(pendingAmount)}
            </p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              {childFee ? `Due ${childFee.dueDate}` : "All settled"}
            </p>
          </Card>
        </Link>

        <Link href="/parent/ptm" className="group">
          <Card className="p-4 h-full hover:border-[#2563EB]/50 transition-all">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-[10px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#2563EB]" />
            </div>
            <p className="mt-3 text-xs text-[#64748B]">Upcoming PTM</p>
            <p className="mt-1 text-base font-bold text-[#111827]">
              {upcomingPtm ? upcomingPtm.date : "None scheduled"}
            </p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              {upcomingPtm
                ? `${upcomingPtm.time} • ${upcomingPtm.teacherName}`
                : "Request a meeting anytime"}
            </p>
          </Card>
        </Link>
      </div>

      {/* Notifications & Recent Exam Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#111827] flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-[#2563EB]" /> School Notices &amp; Alerts
            </h3>
            <Bell className="w-4 h-4 text-[#64748B]" />
          </div>
          <div className="space-y-3">
            {parentNotices.slice(0, 2).map((n) => (
              <div
                key={n.id}
                className="p-3 rounded-[10px] bg-[#EFF6FF]/60 border border-[#DBEAFE]"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#111827]">{n.title}</p>
                  <span className="text-[11px] text-[#2563EB] font-medium">{n.category}</span>
                </div>
                <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{n.message}</p>
              </div>
            ))}
            {parentNotifs.slice(0, 2).map((n) => (
              <div
                key={n.id}
                className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#111827]">
                    {n.title}
                  </p>
                  <span className="text-[11px] text-[#94A3B8]">{n.time}</span>
                </div>
                <p className="text-xs text-[#64748B] mt-1">{n.description}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#111827]">
              Mid-Term Subject Highlights
            </h3>
            <Link
              href="/parent/marks"
              className="text-xs font-medium text-[#2563EB] hover:underline"
            >
              Full report
            </Link>
          </div>
          <div className="space-y-2.5">
            {childMarks.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between p-2.5 rounded-lg border border-[#E2E8F0]"
              >
                <span className="text-xs font-medium text-[#111827]">
                  {m.subject}
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden hidden sm:block">
                    <div
                      className="h-full bg-[#2563EB] rounded-full"
                      style={{ width: `${m.marksObtained}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-[#111827]">
                    {m.marksObtained}/{m.maxMarks}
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

