"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, getToolName, isToolUIPart, type UIMessage } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import type { MediaItem } from "@/data/media";
import { BookingCard, type BookingCardPayload } from "./BookingCard";
import { HumanHandoffCard } from "./HumanHandoffCard";
import { MediaCard } from "./MediaCard";
import { PackageCard, type ChatPackageItem } from "./PackageCard";

interface ChatWidgetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pendingPrompt: string | null;
  onClearPrompt: () => void;
}

const QUICK_PROMPTS = [
  "Compare first-time tandem jumps",
  "Show photos and video from Pattaya",
  "What are Dubai weight limits?",
  "Book a jump",
];

function formatMessage(text: string) {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const trimmed = line.trim();
    const isBullet = trimmed.startsWith("- ") || trimmed.startsWith("* ");
    const content = isBullet ? trimmed.slice(2) : line;

    const parts = content.split(/(\*\*[^*]+\*\*)/g).map((seg, i) => {
      if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) {
        return <strong key={i}>{seg.slice(2, -2)}</strong>;
      }
      return <span key={i}>{seg}</span>;
    });

    if (isBullet) {
      return (
        <div key={lineIdx} className="flex items-start gap-1.5 pl-1">
          <span className="mt-1.5 h-1 w-1 rounded-full bg-current shrink-0" />
          <span>{parts}</span>
        </div>
      );
    }

    if (!trimmed) {
      return <div key={lineIdx} className="h-2" />;
    }

    return <p key={lineIdx}>{parts}</p>;
  });
}

export function ChatWidget({
  open,
  onOpenChange,
  pendingPrompt,
  onClearPrompt,
}: ChatWidgetProps) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    []
  );

  const initialMessages = useMemo<UIMessage[]>(
    () => [
      {
        id: "welcome",
        role: "assistant",
        parts: [
          {
            type: "text",
            text: "Hi — I'm the Greedy Adventures booking assistant. Ask me to compare tandem skydives across Pattaya, Dubai, Mount Abu, or Pokhara, show photos and jump videos, check weather/weight policies, or pick a date to book.",
          },
        ],
      },
    ],
    []
  );

  const { messages, sendMessage, status, error, clearError } = useChat({
    transport,
    messages: initialMessages,
  });

  const isBusy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (open && pendingPrompt && !isBusy) {
      sendMessage({ text: pendingPrompt });
      onClearPrompt();
    }
  }, [open, pendingPrompt, isBusy, sendMessage, onClearPrompt]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, open, status]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isBusy) return;
    clearError();
    sendMessage({ text: trimmed });
    setInput("");
  };

  const triggerPrompt = (prompt: string) => {
    if (isBusy) return;
    clearError();
    sendMessage({ text: prompt });
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open Greedy Adventures booking assistant"
          className="fixed bottom-5 right-5 z-50 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#111111] px-5 text-sm font-medium text-white shadow-lg hover:bg-black transition-colors"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.5 11.6c0 4.1-3.8 7.4-8.5 7.4-1.1 0-2.2-.2-3.2-.5L4 20l1.3-3.6c-1.1-1.3-1.8-3-1.8-4.8 0-4.1 3.8-7.4 8.5-7.4s8.5 3.3 8.5 7.4Z" />
          </svg>
          <span>Ask us anything</span>
        </button>
      )}

      {open && (
        <aside
          aria-label="Greedy Adventures booking assistant"
          className="fixed bottom-0 right-0 sm:bottom-5 sm:right-5 z-50 flex h-[92dvh] sm:h-[640px] w-full sm:w-[420px] flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl border border-[#e7e7e7] bg-white text-[#111111] shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[#e7e7e7] bg-white px-4 py-3">
            <div className="flex items-center gap-2.5">
              <img
                src="https://v2studio.greedyadventures.com/brand/greedy-adventures.png"
                alt="Greedy Adventures"
                className="h-6 w-auto"
              />
              <div>
                <p className="text-sm font-semibold leading-tight text-[#111111]">
                  Booking Assistant
                </p>
                <p className="text-[11.5px] text-[#6b6b6b]">
                  Verified site info · Vetted dropzones
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close chat assistant"
              className="grid h-8 w-8 place-items-center rounded-full border border-[#e7e7e7] text-[#111111] hover:border-[#111111]"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto bg-[#f3f4f6] px-3.5 py-4 space-y-3"
          >
            {messages.map((message) => {
              const isUser = message.role === "user";
              return (
                <div
                  key={message.id}
                  className={`flex flex-col gap-2 ${isUser ? "items-end" : "items-start"}`}
                >
                  {message.parts.map((part, idx) => {
                    if (part.type === "text") {
                      if (!part.text.trim()) return null;
                      return (
                        <div
                          key={idx}
                          className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                            isUser
                              ? "bg-[#111111] text-white"
                              : "border border-[#e7e7e7] bg-white text-[#111111]"
                          }`}
                        >
                          <div className="space-y-1">
                            {formatMessage(part.text)}
                          </div>
                        </div>
                      );
                    }

                    if (isToolUIPart(part)) {
                      const toolName = getToolName(part);
                      if (part.state !== "output-available") {
                        return (
                          <div
                            key={idx}
                            className="rounded-xl border border-[#e7e7e7] bg-white px-3 py-2 text-xs text-[#6b6b6b]"
                          >
                            Checking {toolName.replaceAll("_", " ")}...
                          </div>
                        );
                      }

                      if (toolName === "show_packages") {
                        const out = part.output as { packages?: ChatPackageItem[] };
                        const pkgs = out?.packages ?? [];
                        return (
                          <div key={idx} className="w-full space-y-2.5">
                            {pkgs.map((pkg) => (
                              <PackageCard
                                key={pkg.id}
                                pkg={pkg}
                                onBookPackage={(packageId, tierId) =>
                                  triggerPrompt(
                                    `Open booking card for packageId "${packageId}" with tierId "${tierId}".`
                                  )
                                }
                                onAskMedia={(destination) =>
                                  triggerPrompt(
                                    `Show official photos and videos for ${destination}.`
                                  )
                                }
                              />
                            ))}
                          </div>
                        );
                      }

                      if (toolName === "show_media") {
                        const out = part.output as { media?: MediaItem[] };
                        return (
                          <div key={idx} className="w-full">
                            <MediaCard items={out?.media ?? []} />
                          </div>
                        );
                      }

                      if (toolName === "open_booking_card") {
                        const out = part.output as BookingCardPayload;
                        return (
                          <div key={idx} className="w-full">
                            <BookingCard data={out} />
                          </div>
                        );
                      }

                      if (toolName === "offer_human_handoff") {
                        const out = part.output as {
                          reason: string;
                          suggestedQuestion?: string;
                        };
                        return (
                          <div key={idx} className="w-full">
                            <HumanHandoffCard
                              reason={out.reason}
                              suggestedQuestion={out.suggestedQuestion}
                            />
                          </div>
                        );
                      }
                    }

                    return null;
                  })}
                </div>
              );
            })}

            {isBusy && (
              <div className="flex items-start">
                <div className="rounded-2xl border border-[#e7e7e7] bg-white px-3.5 py-2 text-xs text-[#6b6b6b]">
                  Thinking...
                </div>
              </div>
            )}

            {error && (
              <div
                className="rounded-2xl border border-[#e7e7e7] bg-white p-3 text-xs text-[#c0283f] space-y-2"
                role="alert"
              >
                <p>
                  {error.message ||
                    "Could not reach the AI assistant right now. Check API configuration or request a callback."}
                </p>
                <HumanHandoffCard
                  reason="Leave your number and a real person from Greedy Adventures will help you directly."
                />
              </div>
            )}
          </div>

          {messages.length <= 2 && (
            <div className="flex gap-1.5 overflow-x-auto border-t border-[#e7e7e7] bg-white px-3 py-2">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isBusy}
                  onClick={() => triggerPrompt(q)}
                  className="shrink-0 rounded-full border border-[#e7e7e7] bg-[#f3f4f6] px-3 py-1.5 text-[11.5px] font-medium text-[#111111] hover:border-[#111111] disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#e7e7e7] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about packages, safety, videos, or dates..."
              aria-label="Message Greedy Adventures assistant"
              className="flex-1 rounded-full border border-[#e7e7e7] bg-[#f3f4f6] px-4 py-2.5 text-sm text-[#111111] placeholder:text-[#6b6b6b] focus:border-[#111111] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isBusy}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#111111] px-4 text-xs font-medium text-white hover:bg-black disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
