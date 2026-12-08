"use client";

import React from "react";
import { Mail, Phone, Award, BookOpen, Calendar } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Avatar, Badge, Card } from "@/components/ui/primitives";

export default function TeacherProfilePage() {
  const { teachers } = useEduManage();
  const me = teachers[0];

  if (!me) return null;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold text-[#111827]">Faculty Profile</h2>
        <p className="text-sm text-[#64748B]">
          Your academic credentials, contact details, and assigned classes.
        </p>
      </div>

      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-4">
            <Avatar initials={me.avatar} className="w-16 h-16 text-lg" />
            <div>
              <h3 className="text-lg font-bold text-[#111827]">{me.name}</h3>
              <p className="text-sm text-[#2563EB] font-medium">
                {me.subject} Department
              </p>
              <p className="text-xs text-[#64748B] font-mono mt-0.5">{me.id}</p>
            </div>
          </div>
          <Badge variant="success">{me.status}</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 text-sm">
          <div className="flex items-center gap-3 text-[#111827]">
            <Mail className="w-4 h-4 text-[#2563EB]" />
            <span>{me.email}</span>
          </div>
          <div className="flex items-center gap-3 text-[#111827]">
            <Phone className="w-4 h-4 text-[#2563EB]" />
            <span>{me.phone}</span>
          </div>
          <div className="flex items-center gap-3 text-[#111827]">
            <Award className="w-4 h-4 text-[#2563EB]" />
            <span>{me.qualification}</span>
          </div>
          <div className="flex items-center gap-3 text-[#111827]">
            <Calendar className="w-4 h-4 text-[#2563EB]" />
            <span>
              Joined {me.joinDate} ({me.experienceYears} yrs exp.)
            </span>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2.5 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> Assigned Classrooms
          </p>
          <div className="flex flex-wrap gap-2">
            {me.assignedClasses.map((cls) => (
              <Badge key={cls} variant="default">
                {cls}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

