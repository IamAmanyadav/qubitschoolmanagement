"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Save, CheckCircle2, Clock, XCircle } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { AttendanceStatus } from "@/lib/types";
import { TODAY_DATE } from "@/lib/mock-data";
import {
  Avatar,
  Button,
  Card,
  Input,
  Select,
} from "@/components/ui/primitives";

export default function TeacherAttendancePage() {
  const { students, attendance, saveAttendanceBatch } = useEduManage();

  const [classGrade, setClassGrade] = useState("Grade 10");
  const [section, setSection] = useState("A");
  const [date, setDate] = useState(TODAY_DATE);

  const roster = useMemo(
    () =>
      students.filter(
        (s) => s.classGrade === classGrade && s.section === section
      ),
    [students, classGrade, section]
  );

  const [draft, setDraft] = useState<
    Record<string, { status: AttendanceStatus; remarks: string }>
  >({});

  useEffect(() => {
    const next: Record<string, { status: AttendanceStatus; remarks: string }> = {};
    roster.forEach((s) => {
      const existing = attendance.find(
        (a) =>
          a.studentId === s.id &&
          a.date === date &&
          a.classGrade === classGrade &&
          a.section === section
      );
      next[s.id] = {
        status: existing?.status || "Present",
        remarks: existing?.remarks || "",
      };
    });
    setDraft(next);
  }, [roster, attendance, date, classGrade, section]);

  const summary = useMemo(() => {
    const vals = Object.values(draft);
    const present = vals.filter((v) => v.status === "Present").length;
    const late = vals.filter((v) => v.status === "Late").length;
    const absent = vals.filter((v) => v.status === "Absent").length;
    const total = vals.length || 1;
    const pct = Math.round(((present + late) / total) * 100);
    return { present, late, absent, pct };
  }, [draft]);

  const setStatus = (studentId: string, status: AttendanceStatus) => {
    setDraft((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], status },
    }));
  };

  const handleSave = () => {
    const entries = roster.map((s) => ({
      studentId: s.id,
      status: draft[s.id]?.status || "Present",
      remarks: draft[s.id]?.remarks || "",
    }));
    saveAttendanceBatch(date, classGrade, section, entries);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            Mark Class Attendance
          </h2>
          <p className="text-sm text-[#64748B]">
            Select class, section, and date to mark or edit attendance records.
          </p>
        </div>
        <Button onClick={handleSave}>
          <Save className="w-4 h-4" /> Save Attendance
        </Button>
      </div>

      <Card className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
              Class
            </label>
            <Select
              className="w-full"
              value={classGrade}
              onChange={(e) => setClassGrade(e.target.value)}
            >
              <option value="Grade 10">Grade 10</option>
              <option value="Grade 9">Grade 9</option>
            </Select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
              Section
            </label>
            <Select
              className="w-full"
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option value="A">Section A</option>
              <option value="B">Section B</option>
            </Select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
              Date
            </label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>
      </Card>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-xs text-[#64748B]">Attendance %</p>
          <p className="text-2xl font-bold text-[#2563EB] mt-1">{summary.pct}%</p>
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#64748B]">Present</p>
            <p className="text-2xl font-bold text-[#111827] mt-1">
              {summary.present}
            </p>
          </div>
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#64748B]">Late</p>
            <p className="text-2xl font-bold text-[#111827] mt-1">
              {summary.late}
            </p>
          </div>
          <Clock className="w-5 h-5 text-amber-600" />
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#64748B]">Absent</p>
            <p className="text-2xl font-bold text-[#111827] mt-1">
              {summary.absent}
            </p>
          </div>
          <XCircle className="w-5 h-5 text-rose-600" />
        </Card>
      </div>

      {/* Attendance Marking Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                <th className="py-3.5 px-4">Student</th>
                <th className="py-3.5 px-4">Roll No.</th>
                <th className="py-3.5 px-4">Mark Status</th>
                <th className="py-3.5 px-4">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {roster.map((s) => {
                const current = draft[s.id]?.status || "Present";
                return (
                  <tr key={s.id} className="hover:bg-[#F8FAFC]">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar initials={s.avatar} className="w-8 h-8" />
                        <span className="font-semibold text-[#111827]">
                          {s.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#64748B]">
                      {s.rollNumber}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="inline-flex rounded-[10px] border border-[#E2E8F0] p-0.5 bg-[#F8FAFC]">
                        {(["Present", "Late", "Absent"] as AttendanceStatus[]).map(
                          (st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => setStatus(s.id, st)}
                              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                                current === st
                                  ? st === "Present"
                                    ? "bg-emerald-600 text-white"
                                    : st === "Late"
                                    ? "bg-amber-500 text-white"
                                    : "bg-rose-600 text-white"
                                  : "text-[#64748B] hover:text-[#111827]"
                              }`}
                            >
                              {st}
                            </button>
                          )
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <Input
                        value={draft[s.id]?.remarks || ""}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            [s.id]: { ...prev[s.id], remarks: e.target.value },
                          }))
                        }
                        placeholder="Optional note..."
                        className="h-8 text-xs max-w-xs"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

