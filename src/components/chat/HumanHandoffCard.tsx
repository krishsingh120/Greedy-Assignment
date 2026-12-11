"use client";

import { useState } from "react";

interface HumanHandoffCardProps {
  reason: string;
  suggestedQuestion?: string;
}

export function HumanHandoffCard({ reason, suggestedQuestion = "" }: HumanHandoffCardProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [question, setQuestion] = useState(suggestedQuestion);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/callbacks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phoneOrWhatsapp: phone.trim(),
          question: question.trim() || undefined,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error ?? "Unable to submit request.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error while sending callback request.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#2f7fe0] bg-white p-3.5 text-xs text-[#111111]">
        <p className="font-semibold text-[#111111]">Callback request saved</p>
        <p className="mt-1 text-[#2b2b2b]">
          Thank you, {name}. A real person from Greedy Adventures will reach out to{" "}
          <strong>{phone}</strong> to help with your question.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#e7e7e7] bg-white p-3.5 text-[#111111]">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2f7fe0]">
        Human assistance
      </p>
      <h4 className="mt-0.5 text-[14px] font-semibold">Request a call back</h4>
      <p className="mt-1 text-xs text-[#6b6b6b]">{reason}</p>

      <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full rounded-xl border border-[#e7e7e7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#8a8a8a] focus:border-[#111111] focus:outline-none"
        />
        <input
          type="text"
          placeholder="Phone or WhatsApp number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="w-full rounded-xl border border-[#e7e7e7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#8a8a8a] focus:border-[#111111] focus:outline-none"
        />
        <textarea
          rows={2}
          placeholder="What should our team check for you?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full rounded-xl border border-[#e7e7e7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#8a8a8a] focus:border-[#111111] focus:outline-none"
        />
        {error && (
          <p className="rounded-lg bg-[#fff1f3] px-2.5 py-1.5 text-xs text-[#c0283f]" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-[#111111] py-2 text-xs font-medium text-white hover:bg-black disabled:opacity-50"
        >
          {submitting ? "Sending request..." : "Request a call back"}
        </button>
      </form>
    </div>
  );
}
