"use client";

import React, { useState } from "react";
import { Megaphone, Plus, Trash2 } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { NoticeItem } from "@/lib/types";
import { Badge, Button, Card, Input, Select } from "@/components/ui/primitives";
import { Modal } from "@/components/ui/overlays";

export default function AdminNoticesPage() {
  const { notices, addNotice, deleteNotice } = useEduManage();

  const [openModal, setOpenModal] = useState(false);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState<NoticeItem["category"]>("Academic");
  const [audience, setAudience] = useState<NoticeItem["audience"]>("All");

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    addNotice({
      title: title.trim(),
      message: message.trim(),
      category,
      audience,
      author: "Principal's Office",
    });
    setTitle("");
    setMessage("");
    setOpenModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            School Notice Board &amp; Circulars
          </h2>
          <p className="text-sm text-[#64748B]">
            Publish announcements directly to Teacher and Parent dashboards.
          </p>
        </div>
        <Button onClick={() => setOpenModal(true)}>
          <Plus className="w-4 h-4" /> Post Notice
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {notices.map((n) => (
          <Card key={n.id} className="p-5 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Badge variant="default">{n.category}</Badge>
                  <Badge variant="neutral">Audience: {n.audience}</Badge>
                </div>
                <button
                  onClick={() => deleteNotice(n.id)}
                  className="p-1.5 rounded-lg text-[#64748B] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                  title="Delete Notice"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <h3 className="text-base font-bold text-[#111827] mt-3 flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>{n.title}</span>
              </h3>
              <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
                {n.message}
              </p>
            </div>
            <div className="pt-3 border-t border-[#E2E8F0]/70 flex items-center justify-between text-[11px] text-[#94A3B8]">
              <span>By {n.author}</span>
              <span>{n.date}</span>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        title="Publish New Notice"
        description="Announcements sync immediately to selected portals."
        maxWidth="max-w-md"
      >
        <form onSubmit={handlePublish} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#111827] mb-1">
              Notice Title *
            </label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Winter Break Holiday Circular"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Category
              </label>
              <Select
                className="w-full"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as NoticeItem["category"])
                }
              >
                <option value="Academic">Academic</option>
                <option value="Exam">Exam</option>
                <option value="Holiday">Holiday</option>
                <option value="Fee">Fee</option>
                <option value="General">General</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Target Audience
              </label>
              <Select
                className="w-full"
                value={audience}
                onChange={(e) =>
                  setAudience(e.target.value as NoticeItem["audience"])
                }
              >
                <option value="All">All (Teachers &amp; Parents)</option>
                <option value="Teachers">Teachers Only</option>
                <option value="Parents">Parents Only</option>
              </Select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#111827] mb-1">
              Message *
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              required
              placeholder="Write the circular details..."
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
            <Button type="submit">Publish Notice</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

