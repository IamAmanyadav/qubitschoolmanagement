"use client";

import React, { useState } from "react";
import { Star, Send, MessageSquare } from "lucide-react";
import { useEduManage } from "@/lib/store";
import { Badge, Button, Card, Input, Select } from "@/components/ui/primitives";

export default function ParentReviewsPage() {
  const { students, teachers, reviews, addReview } = useEduManage();
  const child = students.find((s) => s.id === "STU-1001") || students[0];

  const [targetType, setTargetType] = useState<"Teacher" | "Facilities" | "General">("Teacher");
  const [targetName, setTargetName] = useState(teachers[0]?.name || "Dr. Eleanor Vance");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const myReviews = reviews.filter((r) => r.parentName === child?.parentName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!child || !comment.trim()) return;
    addReview({
      parentName: child.parentName,
      studentName: child.name,
      targetType,
      targetName,
      rating,
      comment: comment.trim(),
    });
    setComment("");
    setRating(5);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#111827]">
          Reviews &amp; Feedback
        </h2>
        <p className="text-sm text-[#64748B]">
          Share feedback for teachers or school facilities and track responses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Submit Form */}
        <Card className="lg:col-span-5 p-5 h-fit">
          <h3 className="text-sm font-semibold text-[#111827] mb-4">
            Submit New Feedback
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Feedback Category
              </label>
              <Select
                className="w-full"
                value={targetType}
                onChange={(e) => {
                  const val = e.target.value as typeof targetType;
                  setTargetType(val);
                  if (val === "Teacher") {
                    setTargetName(teachers[0]?.name || "Dr. Eleanor Vance");
                  } else if (val === "Facilities") {
                    setTargetName("Library & Science Labs");
                  } else {
                    setTargetName("School Administration");
                  }
                }}
              >
                <option value="Teacher">Teacher Feedback</option>
                <option value="Facilities">School Facilities</option>
                <option value="General">General Experience</option>
              </Select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                {targetType === "Teacher" ? "Select Teacher" : "Facility / Area"}
              </label>
              {targetType === "Teacher" ? (
                <Select
                  className="w-full"
                  value={targetName}
                  onChange={(e) => setTargetName(e.target.value)}
                >
                  {teachers.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name} ({t.subject})
                    </option>
                  ))}
                </Select>
              ) : (
                <Input
                  value={targetName}
                  onChange={(e) => setTargetName(e.target.value)}
                  required
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1.5">
                Rating
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`w-6 h-6 transition-colors ${
                        star <= rating
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-200"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Your Comments
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                required
                placeholder="Share your experience or suggestions..."
                className="w-full p-3 text-sm bg-white border border-[#E2E8F0] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </div>

            <Button type="submit" className="w-full">
              <Send className="w-4 h-4" /> Submit Feedback
            </Button>
          </form>
        </Card>

        {/* Submitted Reviews List */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-sm font-semibold text-[#111827]">
            Your Submitted Reviews ({myReviews.length})
          </h3>
          {myReviews.map((rev) => (
            <Card key={rev.id} className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="default">{rev.targetType}</Badge>
                  <span className="text-sm font-semibold text-[#111827]">
                    {rev.targetName}
                  </span>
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
              <p className="text-sm text-[#111827]">{rev.comment}</p>
              <p className="text-[11px] text-[#94A3B8]">Submitted on {rev.date}</p>

              {rev.teacherReply && (
                <div className="p-3 rounded-[10px] bg-[#EFF6FF]/60 border border-[#DBEAFE]">
                  <p className="text-xs font-semibold text-[#2563EB] flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" /> Faculty Reply (
                    {rev.repliedAt})
                  </p>
                  <p className="text-xs text-[#111827] mt-1">
                    {rev.teacherReply}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

