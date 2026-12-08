"use client";

import React, { useState } from "react";
import { Calendar, Clock, Plus, User } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Badge, Button, Card, Input, Select } from "@/components/ui/primitives";
import { Modal } from "@/components/ui/overlays";

export default function ParentPTMPage() {
  const { students, teachers, ptms, addPTM } = useEduManage();
  const child = students.find((s) => s.id === "STU-1001") || students[0];
  const myPtms = ptms.filter((p) => p.studentId === child?.id);

  const [openModal, setOpenModal] = useState(false);
  const [teacherId, setTeacherId] = useState(teachers[0]?.id || "TEA-2001");
  const [date, setDate] = useState("2026-12-18");
  const [time, setTime] = useState("03:00 PM");
  const [agenda, setAgenda] = useState("");

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const t = teachers.find((x) => x.id === teacherId);
    if (!child || !t) return;
    addPTM({
      studentId: child.id,
      studentName: child.name,
      parentName: child.parentName,
      teacherId: t.id,
      teacherName: t.name,
      subject: t.subject,
      date,
      time,
      agenda,
      status: "Requested",
    });
    setAgenda("");
    setOpenModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            PTM &amp; Meetings
          </h2>
          <p className="text-sm text-[#64748B]">
            View scheduled parent-teacher meetings or request a new meeting.
          </p>
        </div>
        <Button onClick={() => setOpenModal(true)}>
          <Plus className="w-4 h-4" /> Request a PTM
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {myPtms.map((m) => (
          <Card key={m.id} className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#111827] flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#2563EB]" /> {m.teacherName}
                </h3>
                <p className="text-xs text-[#2563EB] font-medium mt-0.5">
                  {m.subject} &bull; {m.id}
                </p>
              </div>
              <Badge
                variant={
                  m.status === "Completed"
                    ? "success"
                    : m.status === "Requested"
                    ? "warning"
                    : "default"
                }
              >
                {m.status}
              </Badge>
            </div>
            <p className="text-xs text-[#64748B] bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
              {m.agenda}
            </p>
            <div className="flex items-center gap-4 text-xs text-[#64748B]">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {m.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {m.time}
              </span>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        title="Request Parent-Teacher Meeting"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleRequest} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#111827] mb-1">
              Select Teacher
            </label>
            <Select
              className="w-full"
              value={teacherId}
              onChange={(e) => setTeacherId(e.target.value)}
            >
              {teachers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.subject})
                </option>
              ))}
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Preferred Date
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
                Preferred Time
              </label>
              <Input
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#111827] mb-1">
              Discussion Topic
            </label>
            <textarea
              value={agenda}
              onChange={(e) => setAgenda(e.target.value)}
              rows={3}
              required
              placeholder="What would you like to discuss?"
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
            <Button type="submit">Submit Request</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

