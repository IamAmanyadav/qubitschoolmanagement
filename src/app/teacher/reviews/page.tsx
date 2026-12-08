"use client";

import React, { useState } from "react";
import { Star, Send, MessageSquare } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Badge, Button, Card, Input } from "@/components/ui/primitives";

export default function TeacherReviewsPage() {
  const { reviews, replyToReview } = useEduManage();
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const handleReply = (id: string) => {
    const text = replyDrafts[id]?.trim();
    if (!text) return;
    replyToReview(id, text);
    setReplyDrafts((prev) => ({ ...prev, [id]: "" }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#111827]">
          Parent Feedback &amp; Reviews
        </h2>
        <p className="text-sm text-[#64748B]">
          View parent feedback and respond directly to student-related comments.
        </p>
      </div>

      <div className="space-y-4">
        {reviews.map((rev) => (
          <Card key={rev.id} className="p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-[#111827]">
                    {rev.parentName}
                  </h3>
                  <Badge variant="default">{rev.targetType}</Badge>
                  <span className="text-xs text-[#64748B]">
                    re: {rev.targetName}
                  </span>
                </div>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Student: {rev.studentName} &bull; {rev.date}
                </p>
              </div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < rev.rating
                        ? "text-amber-400 fill-amber-400"
                        : "text-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            <p className="text-sm text-[#111827] leading-relaxed">
              {rev.comment}
            </p>

            {rev.teacherReply ? (
              <div className="p-3.5 rounded-[10px] bg-[#EFF6FF]/60 border border-[#DBEAFE]">
                <p className="text-xs font-semibold text-[#2563EB] flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5" /> Your Response (
                  {rev.repliedAt})
                </p>
                <p className="text-xs text-[#111827] mt-1">{rev.teacherReply}</p>
              </div>
            ) : (
              <div className="flex items-center gap-2 pt-1">
                <Input
                  value={replyDrafts[rev.id] || ""}
                  onChange={(e) =>
                    setReplyDrafts((prev) => ({
                      ...prev,
                      [rev.id]: e.target.value,
                    }))
                  }
                  placeholder="Write a professional reply to parent..."
                  className="h-9 text-xs"
                />
                <Button size="sm" onClick={() => handleReply(rev.id)}>
                  <Send className="w-3.5 h-3.5" /> Reply
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

