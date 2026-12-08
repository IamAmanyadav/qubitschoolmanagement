"use client";

import React, { useState, useMemo } from "react";
import { Search, Plus, Eye, Pencil, Trash2, Mail, Phone, Award } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Teacher } from "@/lib/types";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Input,
  Select,
} from "@/components/ui/primitives";
import { ConfirmDialog, Modal } from "@/components/ui/overlays";

const EMPTY_TEACHER = {
  name: "",
  email: "",
  phone: "",
  subject: "Mathematics",
  assignedClasses: ["Grade 10 - A"],
  qualification: "",
  experienceYears: 5,
  joinDate: "2026-08-01",
  status: "Active" as Teacher["status"],
};

export default function AdminTeachersPage() {
  const { teachers, addTeacher, updateTeacher, deleteTeacher } = useEduManage();

  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [formState, setFormState] = useState(EMPTY_TEACHER);
  const [classesInput, setClassesInput] = useState("Grade 10 - A");

  const [viewTeacher, setViewTeacher] = useState<Teacher | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Teacher | null>(null);

  const subjects = useMemo(
    () => Array.from(new Set(teachers.map((t) => t.subject))),
    [teachers]
  );

  const filtered = useMemo(() => {
    return teachers.filter((t) => {
      const q = search.toLowerCase();
      const matchesSearch =
        t.name.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q);
      const matchesSubject =
        subjectFilter === "All" || t.subject === subjectFilter;
      return matchesSearch && matchesSubject;
    });
  }, [teachers, search, subjectFilter]);

  const openAdd = () => {
    setEditingTeacher(null);
    setFormState(EMPTY_TEACHER);
    setClassesInput("Grade 10 - A, Grade 9 - A");
    setFormOpen(true);
  };

  const openEdit = (t: Teacher) => {
    setEditingTeacher(t);
    setFormState({
      name: t.name,
      email: t.email,
      phone: t.phone,
      subject: t.subject,
      assignedClasses: t.assignedClasses,
      qualification: t.qualification,
      experienceYears: t.experienceYears,
      joinDate: t.joinDate,
      status: t.status,
    });
    setClassesInput(t.assignedClasses.join(", "));
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedClasses = classesInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = { ...formState, assignedClasses: parsedClasses };
    if (editingTeacher) {
      updateTeacher(editingTeacher.id, payload);
    } else {
      addTeacher(payload);
    }
    setFormOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">Teacher Management</h2>
          <p className="text-sm text-[#64748B]">
            Faculty directory, subject expertise, and assigned classrooms.
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus className="w-4 h-4" /> Add Teacher
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by teacher name, ID, or subject..."
              className="pl-9"
            />
          </div>
          <Select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
          >
            <option value="All">All Subjects</option>
            {subjects.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </Select>
        </div>
      </Card>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((t) => (
          <Card key={t.id} className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar initials={t.avatar} className="w-11 h-11 text-sm" />
                  <div>
                    <h3 className="text-sm font-bold text-[#111827]">{t.name}</h3>
                    <p className="text-xs text-[#64748B] font-mono">{t.id}</p>
                  </div>
                </div>
                <Badge variant={t.status === "Active" ? "success" : "warning"}>
                  {t.status}
                </Badge>
              </div>

              <div className="mt-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#64748B]">Subject</span>
                  <span className="font-semibold text-[#2563EB]">{t.subject}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#64748B]">Experience</span>
                  <span className="font-medium text-[#111827]">
                    {t.experienceYears} years
                  </span>
                </div>
                <div className="pt-1">
                  <span className="text-[#64748B] block mb-1.5">Assigned Classes</span>
                  <div className="flex flex-wrap gap-1.5">
                    {t.assignedClasses.map((cls) => (
                      <span
                        key={cls}
                        className="px-2 py-0.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-medium text-[#111827]"
                      >
                        {cls}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
              <div className="text-[11px] text-[#64748B] truncate pr-2">
                {t.email}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => setViewTeacher(t)}
                  className="p-1.5 rounded-lg text-[#64748B] hover:text-[#2563EB] hover:bg-[#EFF6FF] cursor-pointer"
                  title="View Profile"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => openEdit(t)}
                  className="p-1.5 rounded-lg text-[#64748B] hover:text-[#111827] hover:bg-slate-100 cursor-pointer"
                  title="Edit"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteTarget(t)}
                  className="p-1.5 rounded-lg text-[#64748B] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingTeacher ? "Edit Teacher Profile" : "Add New Teacher"}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Full Name *
              </label>
              <Input
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Email *
              </label>
              <Input
                type="email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Phone *
              </label>
              <Input
                value={formState.phone}
                onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Primary Subject *
              </label>
              <Input
                value={formState.subject}
                onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Qualification
              </label>
              <Input
                value={formState.qualification}
                onChange={(e) =>
                  setFormState({ ...formState, qualification: e.target.value })
                }
                placeholder="e.g., M.Sc. Physics"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Status
              </label>
              <Select
                className="w-full"
                value={formState.status}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    status: e.target.value as Teacher["status"],
                  })
                }
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
              </Select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#111827] mb-1">
              Assigned Classes (comma separated)
            </label>
            <Input
              value={classesInput}
              onChange={(e) => setClassesInput(e.target.value)}
              placeholder="Grade 10 - A, Grade 9 - B"
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingTeacher ? "Save Changes" : "Add Teacher"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* View Profile Modal */}
      <Modal
        open={Boolean(viewTeacher)}
        onClose={() => setViewTeacher(null)}
        title="Faculty Profile"
        maxWidth="max-w-md"
      >
        {viewTeacher && (
          <div className="space-y-4">
            <div className="flex items-center gap-3.5 p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0]">
              <Avatar initials={viewTeacher.avatar} className="w-12 h-12 text-base" />
              <div>
                <h4 className="text-base font-bold text-[#111827]">
                  {viewTeacher.name}
                </h4>
                <p className="text-xs text-[#2563EB] font-semibold">
                  {viewTeacher.subject} &bull; {viewTeacher.id}
                </p>
              </div>
            </div>
            <div className="space-y-2.5 text-xs text-[#111827]">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#2563EB]" /> {viewTeacher.email}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#2563EB]" /> {viewTeacher.phone}
              </p>
              <p className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#2563EB]" />{" "}
                {viewTeacher.qualification || "Master's in Education"} (
                {viewTeacher.experienceYears} yrs exp.)
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#64748B] mb-1.5">
                Assigned Classes
              </p>
              <div className="flex flex-wrap gap-1.5">
                {viewTeacher.assignedClasses.map((c) => (
                  <Badge key={c} variant="default">
                    {c}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteTeacher(deleteTarget.id)}
        title="Remove Teacher"
        description={
          deleteTarget
            ? `Are you sure you want to remove ${deleteTarget.name} (${deleteTarget.id}) from the faculty directory?`
            : ""
        }
      />
    </div>
  );
}

