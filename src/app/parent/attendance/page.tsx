"use client";

import React from "react";
import { CalendarCheck, CheckCircle2, Clock, XCircle } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Badge, Card } from "@/components/ui/primitives";

const DECEMBER_CALENDAR = [
  { day: 1, status: "Present" },
  { day: 2, status: "Present" },
  { day: 3, status: "Late" },
  { day: 4, status: "Present" },
  { day: 5, status: "Weekend" },
  { day: 6, status: "Weekend" },
  { day: 7, status: "Present" },
  { day: 8, status: "Present" },
  { day: 9, status: "Upcoming" },
  { day: 10, status: "Upcoming" },
  { day: 11, status: "Upcoming" },
  { day: 12, status: "Weekend" },
  { day: 13, status: "Weekend" },
  { day: 14, status: "Upcoming" },
];

export default function ParentAttendancePage() {
  const { students, attendance } = useEduManage();
  const child = students.find((s) => s.id === "STU-1001") || students[0];
  const history = attendance.filter((a) => a.studentId === child?.id);

  const presentDays = history.filter((a) => a.status === "Present").length + 18;
  const lateDays = history.filter((a) => a.status === "Late").length;
  const absentDays = history.filter((a) => a.status === "Absent").length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#111827]">
          Attendance Overview
        </h2>
        <p className="text-sm text-[#64748B]">
          Track {child?.name}&apos;s daily attendance, monthly calendar, and history.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
            <CalendarCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Overall Rate</p>
            <p className="text-xl font-bold text-[#111827]">
              {child?.attendancePercentage ?? 95}%
            </p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Present Days</p>
            <p className="text-xl font-bold text-[#111827]">{presentDays}</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Late Days</p>
            <p className="text-xl font-bold text-[#111827]">{lateDays}</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-rose-50 text-rose-600 flex items-center justify-center">
            <XCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Absent Days</p>
            <p className="text-xl font-bold text-[#111827]">{absentDays}</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Calendar */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#111827]">
              December 2026 Attendance Calendar
            </h3>
            <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Present
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500" /> Late
              </span>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <div
                key={d}
                className="text-center text-[11px] font-semibold text-[#64748B] pb-1"
              >
                {d}
              </div>
            ))}
            {DECEMBER_CALENDAR.map((cell) => {
              const color =
                cell.status === "Present"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : cell.status === "Late"
                  ? "bg-amber-50 border-amber-200 text-amber-700"
                  : cell.status === "Weekend"
                  ? "bg-slate-100 border-slate-200 text-slate-400"
                  : "bg-white border-[#E2E8F0] text-[#64748B]";
              return (
                <div
                  key={cell.day}
                  className={`h-11 rounded-lg border flex flex-col items-center justify-center text-xs font-semibold ${color}`}
                >
                  <span>{cell.day}</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Attendance History */}
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-[#111827] mb-4">
            Recent Attendance Log
          </h3>
          <div className="space-y-2.5">
            {history.map((rec) => (
              <div
                key={rec.id}
                className="flex items-center justify-between p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]"
              >
                <div>
                  <p className="text-xs font-semibold text-[#111827]">
                    {rec.date}
                  </p>
                  <p className="text-[11px] text-[#64748B]">
                    {rec.remarks || "Regular school day"}
                  </p>
                </div>
                <Badge
                  variant={
                    rec.status === "Present"
                      ? "success"
                      : rec.status === "Late"
                      ? "warning"
                      : "danger"
                  }
                >
                  {rec.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

