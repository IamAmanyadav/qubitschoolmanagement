"use client";

import React, { useMemo } from "react";
import { Clock, MapPin, User } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Badge, Card } from "@/components/ui/primitives";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

export default function ParentTimetablePage() {
  const { timetable, students } = useEduManage();
  const child = students.find((s) => s.id === "STU-1001") || students[0];

  const childSlots = useMemo(() => {
    if (!child) return [];
    return timetable.filter(
      (t) => t.classGrade === child.classGrade && t.section === child.section
    );
  }, [timetable, child]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#111827]">
          Class Timetable
        </h2>
        <p className="text-sm text-[#64748B]">
          Weekly period schedule for {child?.name} ({child?.classGrade} - {child?.section}).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {DAYS.map((day) => {
          const slots = childSlots.filter((s) => s.day === day);
          return (
            <Card key={day} className="p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
                <h3 className="text-sm font-bold text-[#111827]">{day}</h3>
                <Badge variant="default">{slots.length} periods</Badge>
              </div>
              <div className="space-y-2.5">
                {slots.map((slot) => (
                  <div
                    key={slot.id}
                    className="p-3 rounded-[10px] bg-[#F8FAFC] space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#2563EB]">
                      <span>{slot.period}</span>
                      <span className="flex items-center gap-1 text-[#64748B]">
                        <Clock className="w-3 h-3" /> {slot.time}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#111827]">
                      {slot.subject}
                    </p>
                    <p className="text-[11px] text-[#64748B] flex items-center gap-1">
                      <User className="w-3 h-3" /> {slot.teacherName}
                    </p>
                    <p className="text-[11px] text-[#64748B] flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {slot.room}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

