"use client";

import React from "react";
import { Download } from "lucide-react";
import { Card, Button, Badge } from "@/components/ui/primitives";
import {
  ATTENDANCE_CHART_DATA,
  ENROLLMENT_CHART_DATA,
  FEE_COLLECTION_CHART_DATA,
} from "@/lib/mock-data";
import {
  AttendanceChart,
  EnrollmentChart,
  FeeCollectionChart,
  PerformanceComparisonChart,
} from "@/components/charts/AnalyticsCharts";
import { useEduManage } from "@/lib/store";

const PERFORMANCE_REPORT_DATA = [
  { subject: "Math", unitTest1: 82, midTerm: 88 },
  { subject: "Science", unitTest1: 79, midTerm: 85 },
  { subject: "English", unitTest1: 84, midTerm: 87 },
  { subject: "Comp. Sci", unitTest1: 89, midTerm: 93 },
  { subject: "History", unitTest1: 76, midTerm: 81 },
];

export default function AdminReportsPage() {
  const { addToast } = useEduManage();

  const handleExport = (name: string) => {
    addToast({
      title: `${name} exported`,
      description: "Demo CSV summary generated.",
      variant: "info",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            School Analytics &amp; Reports
          </h2>
          <p className="text-sm text-[#64748B]">
            Visual insights for attendance, fee collections, student performance, and enrollment.
          </p>
        </div>
        <Button variant="outline" onClick={() => handleExport("Full ERP Report")}>
          <Download className="w-4 h-4" /> Export Summary
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#111827]">
                Attendance Report
              </h3>
              <p className="text-xs text-[#64748B]">
                Daily present, late, and absent percentages
              </p>
            </div>
            <Badge variant="success">94.0% Avg</Badge>
          </div>
          <AttendanceChart data={ATTENDANCE_CHART_DATA} />
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#111827]">
                Fees Collection Report
              </h3>
              <p className="text-xs text-[#64748B]">
                Monthly collected vs pending balances
              </p>
            </div>
            <Badge variant="default">91.4% Collected</Badge>
          </div>
          <FeeCollectionChart data={FEE_COLLECTION_CHART_DATA} />
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#111827]">
                Student Performance Report
              </h3>
              <p className="text-xs text-[#64748B]">
                School-wide subject average: Unit Test 1 vs Mid-Term
              </p>
            </div>
            <Badge variant="info">+5.2% Improvement</Badge>
          </div>
          <PerformanceComparisonChart data={PERFORMANCE_REPORT_DATA} />
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#111827]">
                Enrollment Growth Report
              </h3>
              <p className="text-xs text-[#64748B]">
                Total active students across all grades
              </p>
            </div>
            <Badge variant="success">1,268 Total</Badge>
          </div>
          <EnrollmentChart data={ENROLLMENT_CHART_DATA} />
        </Card>
      </div>
    </div>
  );
}

