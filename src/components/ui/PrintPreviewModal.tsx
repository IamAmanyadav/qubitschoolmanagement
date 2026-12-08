"use client";

import React from "react";
import { Printer, GraduationCap, CheckCircle2 } from "lucide-react";
import { Modal } from "./overlays";
import { Button } from "./primitives";
import { ExamMark, FeeRecord, Student } from "@/lib/types";
import { calculateGrade, formatCurrency } from "@/lib/utils";

export function FeeReceiptModal({
  fee,
  onClose,
}: {
  fee: FeeRecord | null;
  onClose: () => void;
}) {
  if (!fee) return null;

  const balance = Math.max(0, fee.totalAmount - fee.paidAmount);

  return (
    <Modal
      open={Boolean(fee)}
      onClose={onClose}
      title="Official Fee Receipt Preview"
      description="Formatted for print or PDF export"
      maxWidth="max-w-xl"
    >
      <div className="space-y-5 print:p-0">
        {/* Letterhead */}
        <div className="p-5 rounded-[12px] bg-[#0F172A] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-[#2563EB] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-editorial text-lg tracking-wide leading-none">
                OAKRIDGE INTERNATIONAL ACADEMY
              </p>
              <p className="text-[11px] text-slate-300 mt-1">
                142 MG Road, Indiranagar, Bengaluru 560038 &bull; EduManage ERP
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#FBBF24] block">
              Receipt No.
            </span>
            <span className="text-xs font-mono font-semibold">
              {fee.receiptNo || `REC-${fee.id}`}
            </span>
          </div>
        </div>

        {/* Student & Payment Metadata */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
          <div>
            <p className="text-[#64748B]">Student Name</p>
            <p className="font-semibold text-[#111827] mt-0.5">{fee.studentName}</p>
          </div>
          <div>
            <p className="text-[#64748B]">Student ID &amp; Class</p>
            <p className="font-semibold text-[#111827] mt-0.5">
              {fee.studentId} &bull; {fee.classGrade} - {fee.section}
            </p>
          </div>
          <div>
            <p className="text-[#64748B]">Academic Term</p>
            <p className="font-semibold text-[#111827] mt-0.5">{fee.term}</p>
          </div>
          <div>
            <p className="text-[#64748B]">Payment Date</p>
            <p className="font-semibold text-[#111827] mt-0.5">
              {fee.lastPaymentDate || "2026-12-08"}
            </p>
          </div>
        </div>

        {/* Itemized Table */}
        <div className="border border-[#E2E8F0] rounded-[10px] overflow-hidden">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
              <tr>
                <th className="py-2.5 px-4">Fee Component</th>
                <th className="py-2.5 px-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              <tr>
                <td className="py-2.5 px-4 text-[#111827]">Total Academic Fee ({fee.term})</td>
                <td className="py-2.5 px-4 text-right font-medium">
                  {formatCurrency(fee.totalAmount)}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 text-emerald-700 font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Amount Paid
                </td>
                <td className="py-2.5 px-4 text-right font-bold text-emerald-700">
                  {formatCurrency(fee.paidAmount)}
                </td>
              </tr>
              <tr className="bg-[#F8FAFC]">
                <td className="py-2.5 px-4 font-semibold text-[#111827]">
                  Remaining Balance
                </td>
                <td className="py-2.5 px-4 text-right font-bold text-[#111827]">
                  {formatCurrency(balance)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-2">
          <p className="text-[11px] text-[#64748B]">
            Computer-generated receipt &bull; Status: <strong>{fee.status}</strong>
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button onClick={() => window.print()}>
              <Printer className="w-4 h-4" /> Print / Save PDF
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function ReportCardModal({
  student,
  marks,
  onClose,
}: {
  student: Student | null;
  marks: ExamMark[];
  onClose: () => void;
}) {
  if (!student) return null;

  const midTermMarks = marks.filter(
    (m) => m.studentId === student.id && m.examType === "Mid-Term"
  );
  const displayMarks =
    midTermMarks.length > 0
      ? midTermMarks
      : marks.filter((m) => m.studentId === student.id);

  const totalObtained = displayMarks.reduce((s, m) => s + m.marksObtained, 0);
  const totalMax = displayMarks.reduce((s, m) => s + m.maxMarks, 0) || 100;
  const pct =
    displayMarks.length > 0 ? Math.round((totalObtained / totalMax) * 100) : 0;
  const overall = calculateGrade(pct);

  return (
    <Modal
      open={Boolean(student)}
      onClose={onClose}
      title="Academic Report Card"
      description="Official term performance summary"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Letterhead */}
        <div className="p-5 rounded-[12px] bg-[#0F172A] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-[#2563EB] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-editorial text-lg tracking-wide leading-none">
                OAKRIDGE INTERNATIONAL ACADEMY
              </p>
              <p className="text-[11px] text-slate-300 mt-1">
                Academic Session 2026–2027 &bull; Progress Report Card
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#FBBF24] block">
              Overall Grade
            </span>
            <span className="text-lg font-bold">
              {overall.grade} ({pct}%)
            </span>
          </div>
        </div>

        {/* Student Details */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
          <div>
            <p className="text-[#64748B]">Student</p>
            <p className="font-semibold text-[#111827] mt-0.5">{student.name}</p>
          </div>
          <div>
            <p className="text-[#64748B]">Student ID</p>
            <p className="font-mono font-semibold text-[#111827] mt-0.5">{student.id}</p>
          </div>
          <div>
            <p className="text-[#64748B]">Class &amp; Roll</p>
            <p className="font-semibold text-[#111827] mt-0.5">
              {student.classGrade}-{student.section} (#{student.rollNumber})
            </p>
          </div>
          <div>
            <p className="text-[#64748B]">Attendance</p>
            <p className="font-semibold text-[#2563EB] mt-0.5">
              {student.attendancePercentage}%
            </p>
          </div>
        </div>

        {/* Marks Table */}
        {displayMarks.length === 0 ? (
          <p className="text-xs text-[#64748B] text-center py-6">
            No examination marks recorded for this student yet.
          </p>
        ) : (
          <div className="border border-[#E2E8F0] rounded-[10px] overflow-hidden">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
                <tr>
                  <th className="py-2.5 px-4">Subject</th>
                  <th className="py-2.5 px-4">Exam</th>
                  <th className="py-2.5 px-4 text-right">Marks</th>
                  <th className="py-2.5 px-4 text-right">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {displayMarks.map((m) => {
                  const g = calculateGrade(
                    Math.round((m.marksObtained / m.maxMarks) * 100)
                  );
                  return (
                    <tr key={m.id}>
                      <td className="py-2.5 px-4 font-semibold text-[#111827]">
                        {m.subject}
                      </td>
                      <td className="py-2.5 px-4 text-[#64748B]">{m.examType}</td>
                      <td className="py-2.5 px-4 text-right font-semibold">
                        {m.marksObtained} / {m.maxMarks}
                      </td>
                      <td className="py-2.5 px-4 text-right font-bold text-[#2563EB]">
                        {g.grade}
                      </td>
                    </tr>
                  );
                })}
                <tr className="bg-[#F8FAFC] font-bold">
                  <td className="py-2.5 px-4 text-[#111827]" colSpan={2}>
                    Grand Total
                  </td>
                  <td className="py-2.5 px-4 text-right text-[#111827]">
                    {totalObtained} / {totalMax}
                  </td>
                  <td className="py-2.5 px-4 text-right text-[#2563EB]">
                    {pct}% ({overall.grade})
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <p className="text-[11px] text-[#64748B]">
            Guardian: {student.parentName} &bull; {overall.label}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button onClick={() => window.print()}>
              <Printer className="w-4 h-4" /> Print / Save PDF
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

