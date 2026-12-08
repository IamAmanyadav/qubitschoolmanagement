"use client";

import React, { useState } from "react";
import { RotateCcw, Save } from "lucide-react";
import { Button, Card, Input, Select } from "@/components/ui/primitives";
import { useEduManage } from "@/lib/store";

export default function AdminSettingsPage() {
  const { addToast, resetDemoData } = useEduManage();
  const [schoolName, setSchoolName] = useState("Oakridge International Academy");
  const [academicYear, setAcademicYear] = useState("2026-2027");
  const [contactEmail, setContactEmail] = useState("admin@edumanage.demo");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast({
      title: "Settings saved",
      description: "School configuration updated in local demo state.",
      variant: "success",
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold text-[#111827]">System Settings</h2>
        <p className="text-sm text-[#64748B]">
          Configure school metadata and manage local demonstration state.
        </p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSave} className="space-y-4">
          <h3 className="text-sm font-semibold text-[#111827]">
            Institution Profile
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                School Name
              </label>
              <Input
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Active Academic Year
              </label>
              <Select
                className="w-full"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
              >
                <option value="2026-2027">2026–2027</option>
                <option value="2025-2026">2025–2026</option>
              </Select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Primary Admin Email
              </label>
              <Input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="pt-2">
            <Button type="submit">
              <Save className="w-4 h-4" /> Save Configuration
            </Button>
          </div>
        </form>
      </Card>

      <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-[#111827]">
            Reset Demonstration Data
          </h3>
          <p className="text-xs text-[#64748B] mt-1">
            Restore all students, teachers, attendance, marks, fees, PTMs, and reviews to their initial mock values.
          </p>
        </div>
        <Button variant="outline" onClick={resetDemoData}>
          <RotateCcw className="w-4 h-4" /> Reset Demo Data
        </Button>
      </Card>
    </div>
  );
}

