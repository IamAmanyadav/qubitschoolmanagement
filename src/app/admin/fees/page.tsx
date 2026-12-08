"use client";

import React, { useState, useMemo } from "react";
import { Search, CreditCard, CheckCircle2, AlertTriangle, Clock, Printer } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { FEE_STRUCTURE } from "@/lib/mock-data";
import { FeeRecord, FeeStatus } from "@/lib/types";
import { Badge, Button, Card, Input, Select } from "@/components/ui/primitives";
import { FeeReceiptModal } from "@/components/ui/PrintPreviewModal";
import { formatCurrency } from "@/lib/utils";

export default function AdminFeesPage() {
  const { fees, updateFeeStatus } = useEduManage();
  const [receiptFee, setReceiptFee] = useState<FeeRecord | null>(null);

  const [tab, setTab] = useState<"records" | "structure" | "history">("records");
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const stats = useMemo(() => {
    const collected = fees.reduce((s, f) => s + f.paidAmount, 0);
    const pending = fees
      .filter((f) => f.status === "Pending")
      .reduce((s, f) => s + (f.totalAmount - f.paidAmount), 0);
    const overdue = fees
      .filter((f) => f.status === "Overdue")
      .reduce((s, f) => s + (f.totalAmount - f.paidAmount), 0);
    const paidCount = fees.filter((f) => f.status === "Paid").length;
    return { collected, pending, overdue, paidCount };
  }, [fees]);

  const filtered = useMemo(() => {
    return fees.filter((f) => {
      const q = search.toLowerCase();
      const matchesSearch =
        f.studentName.toLowerCase().includes(q) ||
        f.studentId.toLowerCase().includes(q);
      const matchesClass = classFilter === "All" || f.classGrade === classFilter;
      const matchesStatus = statusFilter === "All" || f.status === statusFilter;
      return matchesSearch && matchesClass && matchesStatus;
    });
  }, [fees, search, classFilter, statusFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#111827]">Fees Management</h2>
        <p className="text-sm text-[#64748B]">
          Track fee collections, overdue balances, fee structure, and simulate status updates.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#64748B]">Total Fee Collection</span>
            <CreditCard className="w-4 h-4 text-[#2563EB]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#111827]">
            {formatCurrency(stats.collected)}
          </p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#64748B]">Paid Accounts</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#111827]">
            {stats.paidCount} / {fees.length}
          </p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#64748B]">Pending Fees</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#111827]">
            {formatCurrency(stats.pending)}
          </p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#64748B]">Overdue Fees</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-rose-600">
            {formatCurrency(stats.overdue)}
          </p>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E2E8F0]">
        {[
          { key: "records", label: "Student Fee Records" },
          { key: "structure", label: "Fee Structure" },
          { key: "history", label: "Payment History" },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as typeof tab)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
              tab === t.key
                ? "border-[#2563EB] text-[#2563EB]"
                : "border-transparent text-[#64748B] hover:text-[#111827]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "records" && (
        <>
          <Card className="p-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search student name or ID..."
                  className="pl-9"
                />
              </div>
              <Select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
              >
                <option value="All">All Classes</option>
                <option value="Grade 10">Grade 10</option>
                <option value="Grade 9">Grade 9</option>
                <option value="Grade 8">Grade 8</option>
              </Select>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Overdue">Overdue</option>
              </Select>
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    <th className="py-3.5 px-4">Student</th>
                    <th className="py-3.5 px-4">Class</th>
                    <th className="py-3.5 px-4">Total Fee</th>
                    <th className="py-3.5 px-4">Paid</th>
                    <th className="py-3.5 px-4">Due Date</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Simulate Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-sm">
                  {filtered.map((f) => (
                    <tr key={f.id} className="hover:bg-[#F8FAFC]">
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-[#111827]">
                          {f.studentName}
                        </p>
                        <p className="text-xs text-[#64748B] font-mono">
                          {f.studentId}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#111827]">
                        {f.classGrade} - {f.section}
                      </td>
                      <td className="py-3.5 px-4 font-medium">
                        {formatCurrency(f.totalAmount)}
                      </td>
                      <td className="py-3.5 px-4 text-emerald-700 font-medium">
                        {formatCurrency(f.paidAmount)}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#64748B]">
                        {f.dueDate}
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge
                          variant={
                            f.status === "Paid"
                              ? "success"
                              : f.status === "Overdue"
                              ? "danger"
                              : "warning"
                          }
                        >
                          {f.status}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {f.status !== "Paid" ? (
                            <Button
                              size="sm"
                              onClick={() => updateFeeStatus(f.id, "Paid", f.totalAmount)}
                            >
                              Mark Paid
                            </Button>
                          ) : (
                            <Select
                              className="h-8 text-xs"
                              value={f.status}
                              onChange={(e) =>
                                updateFeeStatus(
                                  f.id,
                                  e.target.value as FeeStatus,
                                  e.target.value === "Paid" ? f.totalAmount : f.paidAmount
                                )
                              }
                            >
                              <option value="Paid">Paid</option>
                              <option value="Pending">Pending</option>
                              <option value="Overdue">Overdue</option>
                            </Select>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {tab === "structure" && (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  <th className="py-3.5 px-4">Grade</th>
                  <th className="py-3.5 px-4">Tuition Fee</th>
                  <th className="py-3.5 px-4">Lab Fee</th>
                  <th className="py-3.5 px-4">Library Fee</th>
                  <th className="py-3.5 px-4">Sports Fee</th>
                  <th className="py-3.5 px-4">Annual Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {FEE_STRUCTURE.map((fs) => (
                  <tr key={fs.id} className="hover:bg-[#F8FAFC]">
                    <td className="py-3.5 px-4 font-semibold text-[#111827]">
                      {fs.classRange}
                    </td>
                    <td className="py-3.5 px-4">{formatCurrency(fs.tuitionFee)}</td>
                    <td className="py-3.5 px-4">{formatCurrency(fs.labFee)}</td>
                    <td className="py-3.5 px-4">{formatCurrency(fs.libraryFee)}</td>
                    <td className="py-3.5 px-4">{formatCurrency(fs.sportsFee)}</td>
                    <td className="py-3.5 px-4 font-bold text-[#2563EB]">
                      {formatCurrency(fs.totalAnnual)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "history" && (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  <th className="py-3.5 px-4">Receipt No.</th>
                  <th className="py-3.5 px-4">Student</th>
                  <th className="py-3.5 px-4">Term</th>
                  <th className="py-3.5 px-4">Amount Paid</th>
                  <th className="py-3.5 px-4">Payment Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {fees
                  .filter((f) => f.paidAmount > 0)
                  .map((f) => (
                    <tr key={f.id} className="hover:bg-[#F8FAFC]">
                      <td className="py-3.5 px-4 font-mono text-xs text-[#2563EB]">
                        {f.receiptNo || `REC-${f.id}`}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#111827]">
                        {f.studentName}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#64748B]">
                        {f.term}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-emerald-700">
                        {formatCurrency(f.paidAmount)}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#64748B]">
                        {f.lastPaymentDate || "2026-09-01"}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setReceiptFee(f)}
                        >
                          <Printer className="w-3.5 h-3.5" /> Receipt
                        </Button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <FeeReceiptModal fee={receiptFee} onClose={() => setReceiptFee(null)} />
    </div>
  );
}

