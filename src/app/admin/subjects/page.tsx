"use client";

import React, { useState, useMemo } from "react";
import {
  BookMarked,
  Plus,
  Search,
  Globe,
  FileEdit,
  Trash2,
  UserCheck,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { useEduManage } from "@/lib/store";
import { SubjectItem, SyllabusUnit } from "@/lib/types";
import {
  Badge,
  Button,
  Card,
  Input,
  Select,
} from "@/components/ui/primitives";
import { ConfirmDialog, Modal } from "@/components/ui/overlays";

export default function AdminSubjectsPage() {
  const {
    subjects,
    teachers,
    addSubject,
    assignSubjectTeacher,
    updateSubjectSyllabus,
    togglePublishSyllabus,
    deleteSubject,
  } = useEduManage();

  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("2026-2027");

  // Add Subject Modal
  const [addOpen, setAddOpen] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [classGrade, setClassGrade] = useState("Grade 10");
  const [academicYear, setAcademicYear] = useState("2026-2027");
  const [teacherId, setTeacherId] = useState(teachers[0]?.id || "TEA-2001");
  const [description, setDescription] = useState("");

  // Edit Syllabus Modal
  const [syllabusTarget, setSyllabusTarget] = useState<SubjectItem | null>(null);
  const [unitsDraft, setUnitsDraft] = useState<SyllabusUnit[]>([]);
  const [newUnitTitle, setNewUnitTitle] = useState("");
  const [newUnitTerm, setNewUnitTerm] = useState<"Term 1" | "Term 2">("Term 1");
  const [newUnitTopics, setNewUnitTopics] = useState("");

  // Delete Subject Confirm
  const [deleteTarget, setDeleteTarget] = useState<SubjectItem | null>(null);

  const filtered = useMemo(() => {
    return subjects.filter((s) => {
      const q = search.toLowerCase();
      const matchesSearch =
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.teacherName.toLowerCase().includes(q);
      const matchesClass = classFilter === "All" || s.classGrade === classFilter;
      const matchesYear = s.academicYear === yearFilter;
      return matchesSearch && matchesClass && matchesYear;
    });
  }, [subjects, search, classFilter, yearFilter]);

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    const teacher = teachers.find((t) => t.id === teacherId);
    addSubject({
      name: name.trim(),
      code: code.trim().toUpperCase(),
      classGrade,
      academicYear,
      teacherId: teacher?.id || "TEA-2001",
      teacherName: teacher?.name || "Dr. Eleanor Vance",
      description: description.trim() || "Core curriculum subject.",
      syllabusPublished: false,
      units: [],
    });
    setName("");
    setCode("");
    setDescription("");
    setAddOpen(false);
  };

  const openSyllabusEditor = (sub: SubjectItem) => {
    setSyllabusTarget(sub);
    setUnitsDraft(sub.units);
    setNewUnitTitle("");
    setNewUnitTopics("");
  };

  const handleAddUnit = () => {
    if (!newUnitTitle.trim()) return;
    const topics = newUnitTopics
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    setUnitsDraft((prev) => [
      ...prev,
      {
        id: `U-${Date.now()}`,
        title: newUnitTitle.trim(),
        term: newUnitTerm,
        topics: topics.length > 0 ? topics : ["Core Concepts"],
      },
    ]);
    setNewUnitTitle("");
    setNewUnitTopics("");
  };

  const handleRemoveUnit = (id: string) => {
    setUnitsDraft((prev) => prev.filter((u) => u.id !== id));
  };

  const handleSaveSyllabus = () => {
    if (!syllabusTarget) return;
    updateSubjectSyllabus(syllabusTarget.id, unitsDraft);
    setSyllabusTarget(null);
  };

  const publishedCount = filtered.filter((s) => s.syllabusPublished).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            Subjects &amp; Syllabus Management
          </h2>
          <p className="text-sm text-[#64748B]">
            Assign subjects to teachers, manage curriculum units, and publish syllabi to Teacher &amp; Parent portals.
          </p>
        </div>
        <Button onClick={() => setAddOpen(true)}>
          <Plus className="w-4 h-4" /> Add Subject
        </Button>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
            <BookMarked className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Total Subjects ({yearFilter})</p>
            <p className="text-xl font-bold text-[#111827]">{filtered.length}</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Published Syllabi</p>
            <p className="text-xl font-bold text-[#111827]">{publishedCount}</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Draft Syllabi</p>
            <p className="text-xl font-bold text-[#111827]">
              {filtered.length - publishedCount}
            </p>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subject, code, or teacher..."
              className="pl-9"
            />
          </div>
          <Select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
          >
            <option value="All">All Classes</option>
            <option value="Grade 10">Grade 10</option>
            <option value="Grade 9">Grade 9</option>
            <option value="Grade 8">Grade 8</option>
          </Select>
          <Select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
          >
            <option value="2026-2027">Academic Year 2026–2027</option>
            <option value="2025-2026">Academic Year 2025–2026</option>
          </Select>
        </div>
      </Card>

      {/* Subject Cards */}
      {filtered.length === 0 ? (
        <Card className="p-10 text-center text-sm text-[#64748B]">
          No subjects found for the selected academic year and class.
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((sub) => (
            <Card key={sub.id} className="p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-semibold text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded-md">
                        {sub.code}
                      </span>
                      <Badge variant="neutral">{sub.classGrade}</Badge>
                    </div>
                    <h3 className="text-base font-bold text-[#111827] mt-2">
                      {sub.name}
                    </h3>
                  </div>
                  <Badge variant={sub.syllabusPublished ? "success" : "warning"}>
                    {sub.syllabusPublished ? "Published" : "Draft"}
                  </Badge>
                </div>

                <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
                  {sub.description}
                </p>

                {/* Assign Teacher Inline */}
                <div className="mt-4 p-3 rounded-[10px] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#64748B] flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-[#2563EB]" /> Assigned Teacher
                  </span>
                  <Select
                    className="h-8 text-xs sm:w-52"
                    value={sub.teacherId}
                    onChange={(e) => assignSubjectTeacher(sub.id, e.target.value)}
                  >
                    {teachers.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </Select>
                </div>

                {/* Units Preview */}
                <div className="mt-3 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Syllabus Units ({sub.units.length})
                  </p>
                  {sub.units.length === 0 ? (
                    <p className="text-xs text-[#94A3B8] italic">
                      No syllabus units added yet.
                    </p>
                  ) : (
                    sub.units.slice(0, 2).map((u) => (
                      <div
                        key={u.id}
                        className="text-xs text-[#111827] flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/70"
                      >
                        <span className="truncate pr-2">{u.title}</span>
                        <span className="text-[11px] text-[#2563EB] font-medium shrink-0">
                          {u.term}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-[#E2E8F0]/70 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openSyllabusEditor(sub)}
                  >
                    <FileEdit className="w-3.5 h-3.5" /> Edit Syllabus
                  </Button>
                  <button
                    onClick={() => setDeleteTarget(sub)}
                    className="p-1.5 rounded-lg text-[#64748B] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title="Delete Subject"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <Button
                  size="sm"
                  variant={sub.syllabusPublished ? "outline" : "primary"}
                  onClick={() =>
                    togglePublishSyllabus(sub.id, !sub.syllabusPublished)
                  }
                >
                  <Globe className="w-3.5 h-3.5" />
                  {sub.syllabusPublished ? "Unpublish" : "Publish Syllabus"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add Subject Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add New Subject"
        description="Create a subject and assign it to a teacher."
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleAddSubject} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Subject Name *
              </label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Economics"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Subject Code *
              </label>
              <Input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g., ECON-10"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Class
              </label>
              <Select
                className="w-full"
                value={classGrade}
                onChange={(e) => setClassGrade(e.target.value)}
              >
                <option value="Grade 10">Grade 10</option>
                <option value="Grade 9">Grade 9</option>
                <option value="Grade 8">Grade 8</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Academic Year
              </label>
              <Select
                className="w-full"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
              >
                <option value="2026-2027">2026-2027</option>
                <option value="2025-2026">2025-2026</option>
              </Select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Assign Teacher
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
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Description
              </label>
              <Input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief overview of subject scope..."
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Subject</Button>
          </div>
        </form>
      </Modal>

      {/* Edit Syllabus Modal */}
      <Modal
        open={Boolean(syllabusTarget)}
        onClose={() => setSyllabusTarget(null)}
        title={syllabusTarget ? `Syllabus — ${syllabusTarget.name} (${syllabusTarget.classGrade})` : "Edit Syllabus"}
        description="Add or remove syllabus units before publishing to Teacher and Parent portals."
        maxWidth="max-w-2xl"
      >
        <div className="space-y-5">
          {/* Existing Units */}
          <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
            {unitsDraft.length === 0 ? (
              <p className="text-xs text-[#64748B] text-center py-4">
                No units added yet. Add your first unit below.
              </p>
            ) : (
              unitsDraft.map((u) => (
                <div
                  key={u.id}
                  className="p-3 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge variant="default">{u.term}</Badge>
                      <p className="text-xs font-semibold text-[#111827]">
                        {u.title}
                      </p>
                    </div>
                    <p className="text-[11px] text-[#64748B] mt-1">
                      Topics: {u.topics.join(" • ")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveUnit(u.id)}
                    className="p-1 text-[#64748B] hover:text-rose-600 cursor-pointer"
                    title="Remove unit"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Add Unit Form */}
          <div className="p-4 rounded-[10px] bg-[#EFF6FF]/60 border border-[#DBEAFE] space-y-3">
            <p className="text-xs font-semibold text-[#111827]">Add Syllabus Unit</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <Input
                className="sm:col-span-2 h-9 text-xs"
                value={newUnitTitle}
                onChange={(e) => setNewUnitTitle(e.target.value)}
                placeholder="Unit title (e.g., Unit 3: Probability)"
              />
              <Select
                className="h-9 text-xs"
                value={newUnitTerm}
                onChange={(e) =>
                  setNewUnitTerm(e.target.value as "Term 1" | "Term 2")
                }
              >
                <option value="Term 1">Term 1</option>
                <option value="Term 2">Term 2</option>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Input
                className="h-9 text-xs"
                value={newUnitTopics}
                onChange={(e) => setNewUnitTopics(e.target.value)}
                placeholder="Topics (comma separated, e.g., Bayes Theorem, Distributions)"
              />
              <Button type="button" size="sm" onClick={handleAddUnit}>
                <Plus className="w-3.5 h-3.5" /> Add
              </Button>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setSyllabusTarget(null)}
            >
              Cancel
            </Button>
            <Button type="button" onClick={handleSaveSyllabus}>
              Save Syllabus
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteSubject(deleteTarget.id)}
        title="Delete Subject"
        description={
          deleteTarget
            ? `Remove ${deleteTarget.name} (${deleteTarget.code}) from ${deleteTarget.classGrade}?`
            : ""
        }
      />
    </div>
  );
}

