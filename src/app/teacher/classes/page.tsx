"use client";

import React, { useState } from "react";
import { Users, BookOpen, Eye } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Avatar, Badge, Button, Card } from "@/components/ui/primitives";
import { Modal } from "@/components/ui/overlays";

export default function TeacherClassesPage() {
  const { teachers, students } = useEduManage();
  const me = teachers[0];
  const assignedClasses = me?.assignedClasses || ["Grade 10 - A", "Grade 10 - B", "Grade 9 - A"];

  const [selectedClass, setSelectedClass] = useState<string | null>(null);

  const classRoster = selectedClass
    ? students.filter((s) => `${s.classGrade} - ${s.section}` === selectedClass)
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#111827]">My Assigned Classes</h2>
        <p className="text-sm text-[#64748B]">
          View your assigned classes, subjects, and student rosters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {assignedClasses.map((cls) => {
          const count = students.filter(
            (s) => `${s.classGrade} - ${s.section}` === cls
          ).length;

          return (
            <Card key={cls} className="p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <Badge variant="default">{me?.subject || "Mathematics"}</Badge>
                </div>
                <h3 className="text-lg font-bold text-[#111827]">{cls}</h3>
                <p className="text-xs text-[#64748B] mt-1 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" /> {count} enrolled students
                </p>
              </div>
              <Button
                variant="outline"
                className="w-full mt-5"
                onClick={() => setSelectedClass(cls)}
              >
                <Eye className="w-4 h-4" /> View Students
              </Button>
            </Card>
          );
        })}
      </div>

      <Modal
        open={Boolean(selectedClass)}
        onClose={() => setSelectedClass(null)}
        title={`Class Roster — ${selectedClass}`}
        description={`${classRoster.length} students enrolled`}
        maxWidth="max-w-xl"
      >
        <div className="space-y-2.5">
          {classRoster.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]"
            >
              <div className="flex items-center gap-3">
                <Avatar initials={s.avatar} className="w-9 h-9" />
                <div>
                  <p className="text-sm font-semibold text-[#111827]">
                    {s.name}
                  </p>
                  <p className="text-xs text-[#64748B]">
                    Roll #{s.rollNumber} &bull; {s.id}
                  </p>
                </div>
              </div>
              <Badge variant="success">{s.attendancePercentage}% Att.</Badge>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}

