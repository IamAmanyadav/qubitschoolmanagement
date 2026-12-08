"use client";

import React from "react";
import { Mail, Phone, MapPin, BookOpen, User } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Avatar, Badge, Card } from "@/components/ui/primitives";

export default function ParentChildPage() {
  const { students, teachers } = useEduManage();
  const child = students.find((s) => s.id === "STU-1001") || students[0];

  if (!child) return null;

  const childTeachers = teachers.filter((t) =>
    t.assignedClasses.includes(`${child.classGrade} - ${child.section}`)
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#111827]">My Child Profile</h2>
        <p className="text-sm text-[#64748B]">
          Personal details, class enrollment, assigned teachers, and guardian information.
        </p>
      </div>

      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-4">
            <Avatar initials={child.avatar} className="w-16 h-16 text-lg" />
            <div>
              <h3 className="text-lg font-bold text-[#111827]">{child.name}</h3>
              <p className="text-sm text-[#2563EB] font-medium">
                {child.classGrade} - Section {child.section}
              </p>
              <p className="text-xs text-[#64748B] font-mono mt-0.5">
                {child.id} &bull; Roll #{child.rollNumber}
              </p>
            </div>
          </div>
          <Badge variant="success">Active Enrollment</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Personal &amp; Class Information
            </h4>
            <div className="space-y-2 text-sm text-[#111827]">
              <p>
                <span className="text-[#64748B]">Date of Birth:</span>{" "}
                {child.dateOfBirth}
              </p>
              <p>
                <span className="text-[#64748B]">Blood Group:</span>{" "}
                {child.bloodGroup}
              </p>
              <p>
                <span className="text-[#64748B]">Admission Date:</span>{" "}
                {child.admissionDate}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#2563EB]" /> {child.email}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#2563EB]" /> {child.address}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Parent / Guardian Details
            </h4>
            <div className="space-y-2 text-sm text-[#111827]">
              <p className="flex items-center gap-2 font-semibold">
                <User className="w-4 h-4 text-[#2563EB]" /> {child.parentName}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#2563EB]" /> {child.parentPhone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#2563EB]" /> {child.parentEmail}
              </p>
              <p>
                <span className="text-[#64748B]">Occupation:</span>{" "}
                {child.parentOccupation}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Assigned Teachers */}
      <Card className="p-6">
        <h4 className="text-sm font-semibold text-[#111827] mb-4 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#2563EB]" /> Class Teachers
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {childTeachers.map((t) => (
            <div
              key={t.id}
              className="p-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-3"
            >
              <Avatar initials={t.avatar} className="w-10 h-10" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#111827] truncate">
                  {t.name}
                </p>
                <p className="text-xs text-[#2563EB] font-medium">{t.subject}</p>
                <p className="text-[11px] text-[#64748B] truncate">{t.email}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

