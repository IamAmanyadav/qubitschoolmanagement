"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Save } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { ExamMark } from "@/lib/types";
import {
  Avatar,
  Button,
  Card,
  Input,
  Select,
} from "@/components/ui/primitives";
import { calculateGrade } from "@/lib/utils";

export default function TeacherMarksPage() {
  const { students, marks, saveMarksBatch } = useEduManage();

  const [selectedClass, setSelectedClass] = useState("Grade 10 - A");
  const [subject, setSubject] = useState("Mathematics");
  const [examType, setExamType] = useState<ExamMark["examType"]>("Mid-Term");

  const roster = useMemo(
    () =>
      students.filter(
        (s) => `${s.classGrade} - ${s.section}` === selectedClass
      ),
    [students, selectedClass]
  );

  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    const next: Record<string, number> = {};
    roster.forEach((s) => {
      const existing = marks.find(
        (m) =>
          m.studentId === s.id &&
          m.subject === subject &&
          m.examType === examType
      );
      next[s.id] = existing?.marksObtained ?? 85;
    });
    setScores(next);
  }, [roster, marks, subject, examType]);

  const handleSave = () => {
    const entries = roster.map((s) => ({
      studentId: s.id,
      marksObtained: Math.min(100, Math.max(0, Number(scores[s.id] ?? 0))),
      maxMarks: 100,
    }));
    saveMarksBatch(examType, subject, entries);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">Marks &amp; Results</h2>
          <p className="text-sm text-[#64748B]">
            Enter and edit student examination scores with automatic percentage and grade calculation.
          </p>
        </div>
        <Button onClick={handleSave}>
          <Save className="w-4 h-4" /> Save Results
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
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="Grade 10 - A">Grade 10 - A</option>
              <option value="Grade 10 - B">Grade 10 - B</option>
              <option value="Grade 9 - A">Grade 9 - A</option>
            </Select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
              Subject
            </label>
            <Select
              className="w-full"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option value="Mathematics">Mathematics</option>
              <option value="Science">Science</option>
              <option value="English">English</option>
              <option value="Computer Science">Computer Science</option>
              <option value="History">History</option>
            </Select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
              Examination Type
            </label>
            <Select
              className="w-full"
              value={examType}
              onChange={(e) =>
                setExamType(e.target.value as ExamMark["examType"])
              }
            >
              <option value="Mid-Term">Mid-Term</option>
              <option value="Final Term">Final Term</option>
              <option value="Unit Test 1">Unit Test 1</option>
              <option value="Unit Test 2">Unit Test 2</option>
            </Select>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                <th className="py-3.5 px-4">Student</th>
                <th className="py-3.5 px-4">Roll No.</th>
                <th className="py-3.5 px-4">Marks (Out of 100)</th>
                <th className="py-3.5 px-4">Percentage</th>
                <th className="py-3.5 px-4">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {roster.map((s) => {
                const val = scores[s.id] ?? 0;
                const pct = Math.min(100, Math.max(0, Math.round(val)));
                const gradeObj = calculateGrade(pct);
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
                      <Input
                        type="number"
                        min={0}
                        max={100}
                        value={val}
                        onChange={(e) =>
                          setScores((prev) => ({
                            ...prev,
                            [s.id]: Number(e.target.value),
                          }))
                        }
                        className="w-24 h-8 text-sm font-semibold"
                      />
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#111827]">
                      {pct}%
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${gradeObj.color}`}
                      >
                        {gradeObj.grade} ({gradeObj.label})
                      </span>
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

