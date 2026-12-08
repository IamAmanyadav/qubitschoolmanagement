"use client";

import React, { useMemo, useState } from "react";
import { Award, Printer } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Badge, Button, Card } from "@/components/ui/primitives";
import { ReportCardModal } from "@/components/ui/PrintPreviewModal";
import { calculateGrade } from "@/lib/utils";
import { PerformanceComparisonChart } from "@/components/charts/AnalyticsCharts";

export default function ParentMarksPage() {
  const { students, marks } = useEduManage();
  const [printOpen, setPrintOpen] = useState(false);
  const child = students.find((s) => s.id === "STU-1001") || students[0];

  const midTermMarks = useMemo(
    () =>
      marks.filter(
        (m) => m.studentId === child?.id && m.examType === "Mid-Term"
      ),
    [marks, child]
  );

  const unitTestMarks = useMemo(
    () =>
      marks.filter(
        (m) => m.studentId === child?.id && m.examType === "Unit Test 1"
      ),
    [marks, child]
  );

  const chartData = useMemo(() => {
    return midTermMarks.map((m) => {
      const ut = unitTestMarks.find((u) => u.subject === m.subject);
      return {
        subject: m.subject.slice(0, 8),
        unitTest1: ut?.marksObtained ?? 80,
        midTerm: m.marksObtained,
      };
    });
  }, [midTermMarks, unitTestMarks]);

  const totalObtained = midTermMarks.reduce((s, m) => s + m.marksObtained, 0);
  const totalMax = midTermMarks.reduce((s, m) => s + m.maxMarks, 0) || 100;
  const overallPct = Math.round((totalObtained / totalMax) * 100);
  const overallGrade = calculateGrade(overallPct);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            Academic Performance
          </h2>
          <p className="text-sm text-[#64748B]">
            Subject-wise marks, grades, and examination progress comparison for {child?.name}.
          </p>
        </div>
        <Button variant="outline" onClick={() => setPrintOpen(true)}>
          <Printer className="w-4 h-4" /> Print Report Card
        </Button>
      </div>

      {/* Overall Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Mid-Term Percentage</p>
            <p className="text-2xl font-bold text-[#111827]">{overallPct}%</p>
          </div>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-[#64748B]">Overall Grade</p>
          <p className="text-2xl font-bold text-[#2563EB] mt-1">
            {overallGrade.grade}{" "}
            <span className="text-sm font-medium text-[#64748B]">
              ({overallGrade.label})
            </span>
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-[#64748B]">Total Score</p>
          <p className="text-2xl font-bold text-[#111827] mt-1">
            {totalObtained}{" "}
            <span className="text-sm font-normal text-[#64748B]">
              / {totalMax}
            </span>
          </p>
        </Card>
      </div>

      {/* Chart */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#111827]">
              Examination Comparison (Unit Test 1 vs Mid-Term)
            </h3>
            <p className="text-xs text-[#64748B]">
              Subject-by-subject progression across terms
            </p>
          </div>
          <Badge variant="success">Improving</Badge>
        </div>
        <PerformanceComparisonChart data={chartData} />
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                <th className="py-3.5 px-4">Subject</th>
                <th className="py-3.5 px-4">Mid-Term Score</th>
                <th className="py-3.5 px-4">Unit Test 1</th>
                <th className="py-3.5 px-4">Grade</th>
                <th className="py-3.5 px-4">Teacher Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {midTermMarks.map((m) => {
                const ut = unitTestMarks.find((u) => u.subject === m.subject);
                const g = calculateGrade(
                  Math.round((m.marksObtained / m.maxMarks) * 100)
                );
                return (
                  <tr key={m.id} className="hover:bg-[#F8FAFC]">
                    <td className="py-3.5 px-4 font-semibold text-[#111827]">
                      {m.subject}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#111827]">
                      {m.marksObtained} / {m.maxMarks}
                    </td>
                    <td className="py-3.5 px-4 text-[#64748B]">
                      {ut ? `${ut.marksObtained} / ${ut.maxMarks}` : "—"}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${g.color}`}
                      >
                        {g.grade}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#64748B]">
                      {m.teacherRemarks || "Consistent performance"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <ReportCardModal
        student={printOpen ? child : null}
        marks={marks}
        onClose={() => setPrintOpen(false)}
      />
    </div>
  );
}

