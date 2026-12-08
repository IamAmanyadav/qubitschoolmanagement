"use client";

import React, { useState } from "react";
import { Plus, Calendar, Clock, CheckCircle2 } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { PTMStatus } from "@/lib/types";
import { Badge, Button, Card, Input, Select } from "@/components/ui/primitives";
import { Modal } from "@/components/ui/overlays";

export default function TeacherPTMPage() {
  const { ptms, students, teachers, addPTM, updatePTMStatus } = useEduManage();
  const me = teachers[0];

  const [openModal, setOpenModal] = useState(false);
  const [studentId, setStudentId] = useState(students[0]?.id || "STU-1001");
  const [date, setDate] = useState("2026-12-16");
  const [time, setTime] = useState("11:00 AM");
  const [agenda, setAgenda] = useState("");

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    const stu = students.find((s) => s.id === studentId);
    if (!stu) return;
    addPTM({
      studentId: stu.id,
      studentName: stu.name,
      parentName: stu.parentName,
      teacherId: me?.id || "TEA-2001",
      teacherName: me?.name || "Dr. Eleanor Vance",
      subject: me?.subject || "Mathematics",
      date,
      time,
      agenda,
      status: "Scheduled",
    });
    setAgenda("");
    setOpenModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">PTM Management</h2>
          <p className="text-sm text-[#64748B]">
            Schedule parent-teacher meetings and update meeting statuses.
          </p>
        </div>
        <Button onClick={() => setOpenModal(true)}>
          <Plus className="w-4 h-4" /> Schedule PTM
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ptms.map((m) => (
          <Card key={m.id} className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">
                  {m.studentName} &bull;{" "}
                  <span className="font-normal text-[#64748B]">
                    Parent: {m.parentName}
                  </span>
                </h3>
                <p className="text-xs text-[#2563EB] font-medium mt-0.5">
                  {m.subject} ({m.id})
                </p>
              </div>
              <Badge
                variant={
                  m.status === "Completed"
                    ? "success"
                    : m.status === "Requested"
                    ? "warning"
                    : m.status === "Cancelled"
                    ? "danger"
                    : "default"
                }
              >
                {m.status}
              </Badge>
            </div>

            <p className="text-xs text-[#64748B] bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
              {m.agenda}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-3 text-xs text-[#64748B]">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {m.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {m.time}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {m.status === "Requested" && (
                  <Button
                    size="sm"
                    onClick={() => updatePTMStatus(m.id, "Scheduled")}
                  >
                    Approve
                  </Button>
                )}
                {m.status === "Scheduled" && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updatePTMStatus(m.id, "Completed")}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Mark Done
                  </Button>
                )}
                <Select
                  className="h-8 text-xs"
                  value={m.status}
                  onChange={(e) =>
                    updatePTMStatus(m.id, e.target.value as PTMStatus)
                  }
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="Completed">Completed</option>
                  <option value="Requested">Requested</option>
                  <option value="Cancelled">Cancelled</option>
                </Select>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        title="Schedule Parent-Teacher Meeting"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSchedule} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#111827] mb-1">
              Select Student &amp; Parent
            </label>
            <Select
              className="w-full"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.classGrade}-{s.section}) — {s.parentName}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Date
              </label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Time
              </label>
              <Input
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="10:30 AM"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#111827] mb-1">
              Meeting Agenda
            </label>
            <textarea
              value={agenda}
              onChange={(e) => setAgenda(e.target.value)}
              rows={3}
              required
              placeholder="Topics to discuss with parent..."
              className="w-full p-3 text-sm bg-white border border-[#E2E8F0] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpenModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Schedule Meeting</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

