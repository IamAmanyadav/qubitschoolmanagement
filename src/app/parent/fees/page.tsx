"use client";

import React from "react";
import { CreditCard, Download, CheckCircle2, Clock } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Badge, Button, Card } from "@/components/ui/primitives";
import { formatCurrency } from "@/lib/utils";

export default function ParentFeesPage() {
  const { students, fees, updateFeeStatus, addToast } = useEduManage();
  const child = students.find((s) => s.id === "STU-1001") || students[0];
  const myFees = fees.filter((f) => f.studentId === child?.id);
  const current = myFees[0];

  const totalAnnual = current?.totalAmount ?? 4800;
  const paidAmount = current?.paidAmount ?? 3600;
  const pendingAmount = Math.max(0, totalAnnual - paidAmount);

  const handleDownloadReceipt = (receiptNo: string) => {
    addToast({
      title: "Receipt downloaded",
      description: `Simulated PDF receipt ${receiptNo} saved.`,
      variant: "info",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            Fees &amp; Payment History
          </h2>
          <p className="text-sm text-[#64748B]">
            View annual fee breakdown, pending dues, and download payment receipts for {child?.name}.
          </p>
        </div>
        {current && pendingAmount > 0 && (
          <Button
            onClick={() =>
              updateFeeStatus(current.id, "Paid", current.totalAmount)
            }
          >
            <CreditCard className="w-4 h-4" /> Simulate Pay{" "}
            {formatCurrency(pendingAmount)}
          </Button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-xs text-[#64748B]">Total Annual Fees</p>
          <p className="text-2xl font-bold text-[#111827] mt-1">
            {formatCurrency(totalAnnual)}
          </p>
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#64748B]">Paid Amount</p>
            <p className="text-2xl font-bold text-emerald-700 mt-1">
              {formatCurrency(paidAmount)}
            </p>
          </div>
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#64748B]">Pending Amount</p>
            <p className="text-2xl font-bold text-[#111827] mt-1">
              {formatCurrency(pendingAmount)}
            </p>
            {pendingAmount > 0 && current && (
              <p className="text-[11px] text-amber-700 mt-0.5">
                Due by {current.dueDate}
              </p>
            )}
          </div>
          <Clock className="w-5 h-5 text-amber-600" />
        </Card>
      </div>

      {/* Payment History Table */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E2E8F0]">
          <h3 className="text-sm font-semibold text-[#111827]">
            Payment History &amp; Receipts
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                <th className="py-3.5 px-4">Receipt No.</th>
                <th className="py-3.5 px-4">Term</th>
                <th className="py-3.5 px-4">Paid Amount</th>
                <th className="py-3.5 px-4">Due Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {myFees.map((f) => (
                <tr key={f.id} className="hover:bg-[#F8FAFC]">
                  <td className="py-3.5 px-4 font-mono text-xs text-[#2563EB]">
                    {f.receiptNo || `REC-${f.id}`}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-[#111827]">
                    {f.term}
                  </td>
                  <td className="py-3.5 px-4 font-semibold">
                    {formatCurrency(f.paidAmount)} / {formatCurrency(f.totalAmount)}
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
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        handleDownloadReceipt(f.receiptNo || f.id)
                      }
                    >
                      <Download className="w-3.5 h-3.5" /> Receipt
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

