"use client";

import React from "react";
import { Mail, Phone, MapPin, User } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Avatar, Badge, Card } from "@/components/ui/primitives";

export default function ParentProfilePage() {
  const { students } = useEduManage();
  const child = students.find((s) => s.id === "STU-1001") || students[0];

  if (!child) return null;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold text-[#111827]">Parent Profile</h2>
        <p className="text-sm text-[#64748B]">
          Your guardian account details and linked student information.
        </p>
      </div>

      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-4">
            <Avatar initials="RS" className="w-16 h-16 text-lg" />
            <div>
              <h3 className="text-lg font-bold text-[#111827]">
                {child.parentName}
              </h3>
              <p className="text-sm text-[#2563EB] font-medium">
                Parent / Guardian
              </p>
              <p className="text-xs text-[#64748B] mt-0.5">
                {child.parentOccupation}
              </p>
            </div>
          </div>
          <Badge variant="default">Verified Parent</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 text-sm">
          <div className="flex items-center gap-3 text-[#111827]">
            <Mail className="w-4 h-4 text-[#2563EB]" />
            <span>{child.parentEmail}</span>
          </div>
          <div className="flex items-center gap-3 text-[#111827]">
            <Phone className="w-4 h-4 text-[#2563EB]" />
            <span>{child.parentPhone}</span>
          </div>
          <div className="flex items-center gap-3 text-[#111827] sm:col-span-2">
            <MapPin className="w-4 h-4 text-[#2563EB]" />
            <span>{child.address}</span>
          </div>
          <div className="flex items-center gap-3 text-[#111827] sm:col-span-2 pt-2 border-t border-[#E2E8F0]">
            <User className="w-4 h-4 text-[#2563EB]" />
            <span>
              Linked Student: <strong>{child.name}</strong> ({child.classGrade}{" "}
              - {child.section}, {child.id})
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}

