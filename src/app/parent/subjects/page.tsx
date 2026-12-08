"use client";

import React, { useState, useMemo } from "react";
import { BookMarked, CheckCircle2, Clock, Layers, User } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Badge, Card, Select } from "@/components/ui/primitives";

export default function ParentSubjectsPage() {
  const { students, subjects } = useEduManage();
  const child = students.find((s) => s.id === "STU-1001") || students[0];

  const [academicYear, setAcademicYear] = useState("2026-2027");
  const [expandedId, setExpandedId] = useState<string | null>("SUB-101");

  const classSubjects = useMemo(() => {
    if (!child) return [];
    return subjects.filter(
      (s) => s.classGrade === child.classGrade && s.academicYear === academicYear
    );
  }, [subjects, child, academicYear]);

  if (!child) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            Subjects &amp; Academic Syllabus
          </h2>
          <p className="text-sm text-[#64748B]">
            Subject list and published syllabus for {child.name} ({child.classGrade} - {child.section}).
          </p>
        </div>

        <Select
          className="h-10 text-xs sm:w-48"
          value={academicYear}
          onChange={(e) => setAcademicYear(e.target.value)}
        >
          <option value="2026-2027">Academic Year 2026–2027</option>
          <option value="2025-2026">Academic Year 2025–2026</option>
        </Select>
      </div>

      {classSubjects.length === 0 ? (
        <Card className="p-10 text-center text-sm text-[#64748B]">
          No subjects listed for {child.classGrade} in {academicYear}.
        </Card>
      ) : (
        <div className="space-y-4">
          {classSubjects.map((sub) => {
            const isExpanded = expandedId === sub.id;
            return (
              <Card key={sub.id} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedId(isExpanded ? null : sub.id)
                  }
                  className="w-full p-5 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-white/60 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-semibold text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded-md">
                        {sub.code}
                      </span>
                      <span className="text-xs text-[#64748B] flex items-center gap-1">
                        <User className="w-3.5 h-3.5" /> {sub.teacherName}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#111827] flex items-center gap-2">
                      <BookMarked className="w-4 h-4 text-[#2563EB]" /> {sub.name}
                    </h3>
                    <p className="text-xs text-[#64748B]">{sub.description}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {sub.syllabusPublished ? (
                      <Badge variant="success">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Syllabus Published ({sub.units.length} units)
                      </Badge>
                    ) : (
                      <Badge variant="warning">
                        <Clock className="w-3 h-3 mr-1" /> Pending Publication
                      </Badge>
                    )}
                    <span className="text-xs font-semibold text-[#2563EB]">
                      {isExpanded ? "Hide" : "View"}
                    </span>
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-[#E2E8F0]/70">
                    {!sub.syllabusPublished ? (
                      <p className="text-xs text-[#64748B] py-3">
                        The syllabus for {sub.name} is currently being finalized by the administration and will appear here once published.
                      </p>
                    ) : sub.units.length === 0 ? (
                      <p className="text-xs text-[#64748B] py-3">
                        No syllabus units have been added yet.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-3">
                        {sub.units.map((unit) => (
                          <div
                            key={unit.id}
                            className="p-4 rounded-[10px] bg-[#F8FAFC] space-y-2"
                          >
                            <span className="text-[11px] font-semibold text-[#2563EB] flex items-center gap-1">
                              <Layers className="w-3.5 h-3.5" /> {unit.term}
                            </span>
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
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

