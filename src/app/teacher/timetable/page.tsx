"use client";

import React, { useMemo } from "react";
import { Clock, MapPin } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Badge, Card } from "@/components/ui/primitives";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

export default function TeacherTimetablePage() {
  const { timetable, teachers } = useEduManage();
  const me = teachers[0];

  const mySlots = useMemo(
    () => timetable.filter((t) => t.teacherId === (me?.id || "TEA-2001")),
    [timetable, me]
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#111827]">
          My Teaching Timetable
        </h2>
        <p className="text-sm text-[#64748B]">
          Weekly period schedule for {me?.name || "Dr. Eleanor Vance"} ({me?.subject || "Mathematics"}).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {DAYS.map((day) => {
          const slots = mySlots.filter((s) => s.day === day);
          return (
            <Card key={day} className="p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
                <h3 className="text-sm font-bold text-[#111827]">{day}</h3>
                <Badge variant="default">{slots.length} classes</Badge>
              </div>
              {slots.length === 0 ? (
                <p className="text-xs text-[#94A3B8] py-4 text-center">
                  No lectures today.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {slots.map((slot) => (
                    <div
                      key={slot.id}
                      className="p-3 rounded-[10px] bg-[#F8FAFC] space-y-1.5"
                    >
                      <span className="text-[11px] font-mono text-[#2563EB] flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {slot.time}
                      </span>
                      <p className="text-xs font-bold text-[#111827]">
                        {slot.classGrade} - {slot.section}
                      </p>
                      <p className="text-[11px] text-[#64748B] flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {slot.room}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

