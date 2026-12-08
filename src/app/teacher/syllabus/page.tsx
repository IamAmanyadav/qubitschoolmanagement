"use client";

import React, { useState, useMemo } from "react";
import { BookMarked, CheckCircle2, Layers } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Badge, Card, Select } from "@/components/ui/primitives";

export default function TeacherSyllabusPage() {
  const { subjects, teachers } = useEduManage();
  const me = teachers[0]; // Dr. Eleanor Vance (TEA-2001)

  const [scope, setScope] = useState<"mine" | "all">("mine");
  const [yearFilter, setYearFilter] = useState("2026-2027");

  const visibleSubjects = useMemo(() => {
    return subjects.filter((s) => {
      if (!s.syllabusPublished) return false;
      if (s.academicYear !== yearFilter) return false;
      if (scope === "mine" && me) {
        return s.teacherId === me.id;
      }
      return true;
    });
  }, [subjects, scope, yearFilter, me]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            Published Syllabi
          </h2>
          <p className="text-sm text-[#64748B]">
            View curriculum units and topics published by school administration.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-[10px] bg-white/80 p-1 shadow-2xs">
            <button
              type="button"
              onClick={() => setScope("mine")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                scope === "mine"
                  ? "bg-[#2563EB] text-white"
                  : "text-[#64748B] hover:text-[#111827]"
              }`}
            >
              My Subjects
            </button>
            <button
              type="button"
              onClick={() => setScope("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                scope === "all"
                  ? "bg-[#2563EB] text-white"
                  : "text-[#64748B] hover:text-[#111827]"
              }`}
            >
              All Published
            </button>
          </div>

          <Select
            className="h-9 text-xs"
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
          >
            <option value="2026-2027">2026–2027</option>
            <option value="2025-2026">2025–2026</option>
          </Select>
        </div>
      </div>

      {visibleSubjects.length === 0 ? (
        <Card className="p-10 text-center text-sm text-[#64748B]">
          No published syllabi found for this selection. Ask an Administrator to publish the syllabus.
        </Card>
      ) : (
        <div className="space-y-5">
          {visibleSubjects.map((sub) => (
            <Card key={sub.id} className="p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]/70">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-semibold text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded-md">
                      {sub.code}
                    </span>
                    <Badge variant="neutral">{sub.classGrade}</Badge>
                    <Badge variant="success">
                      <CheckCircle2 className="w-3 h-3 mr-1" /> Published
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold text-[#111827] mt-2">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Assigned to {sub.teacherName} &bull; Academic Year {sub.academicYear}
                  </p>
                </div>
                {sub.publishedAt && (
                  <span className="text-xs text-[#64748B] font-mono">
                    Published {sub.publishedAt}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sub.units.map((unit) => (
                  <div
                    key={unit.id}
                    className="p-4 rounded-[10px] bg-[#F8FAFC] space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#2563EB] flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" /> {unit.term}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#111827]">
                      {unit.title}
                    </p>
                    <ul className="space-y-1">
                      {unit.topics.map((topic) => (
                        <li
                          key={topic}
                          className="text-xs text-[#64748B] flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

