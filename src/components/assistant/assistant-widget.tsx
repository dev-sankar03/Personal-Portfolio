"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, Bot, Sparkles, X } from "lucide-react";
import type { ChatMessage } from "@/types";
import { suggestedQuestions } from "@/lib/assistant-context";
import { profile } from "@/data/profile";
import { useDialog } from "@/hooks/use-dialog";
import { cn } from "@/lib/utils";

const MAX_CHARS = 500;

type Source = "model" | "fallback" | null;

/**
 * Yields the answer so far on each chunk. The accumulator lives outside the
 * component, so React never sees a mutated render-scope local.
 */
async function* readAnswer(reader: ReadableStreamDefaultReader<Uint8Array>) {
  const decoder = new TextDecoder();
  let answer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    answer += decoder.decode(value, { stream: true });
    yield answer;
  }

  yield answer;
}

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<Source>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useDialog({
    open,
    onClose: () => setOpen(false),
    containerRef: panelRef,
    lockScroll: false,
  });

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, streaming]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const send = async (question: string) => {
    const trimmed = question.trim().slice(0, MAX_CHARS);
    if (!trimmed || streaming) return;

    setError(null);
    setInput("");

    // Keep the request inside the endpoint's 10-message limit.
    const history = [...messages, { role: "user" as const, content: trimmed }];
    const payload = history.slice(-10);

    setMessages([...history, { role: "assistant", content: "" }]);
    setStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(
          data?.error ?? "Something went wrong reaching the assistant.",
        );
      }

      setSource(
        response.headers.get("x-assistant-source") === "fallback"
          ? "fallback"
          : "model",
      );

      const reader = response.body?.getReader();
      if (!reader) throw new Error("The assistant returned an empty response.");

      let latest = "";

      for await (const answer of readAnswer(reader)) {
        latest = answer;
        setMessages((current) => {
          const updated = [...current];
          updated[updated.length - 1] = { role: "assistant", content: answer };
          return updated;
        });
      }

      if (!latest.trim()) {
        throw new Error("The assistant didn't return an answer. Try rephrasing.");
      }
    } catch (caught) {
      if (caught instanceof DOMException && caught.name === "AbortError") return;
      setMessages((current) => current.slice(0, -1));
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong reaching the assistant.",
      );
    } finally {
      setStreaming(false);
      abortRef.current = null;
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        className={cn(
          "glass fixed right-4 bottom-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-full pr-4 pl-3.5 text-sm font-medium text-fg transition-[transform,opacity] duration-200 hover:scale-[1.03] active:scale-95 sm:right-6 sm:bottom-6",
          open && "pointer-events-none opacity-0",
        )}
      >
        <Sparkles aria-hidden strokeWidth={1.75} className="size-4 text-accent" />
        Ask my portfolio
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-bg/40 backdrop-blur-[2px] sm:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="false"
              aria-label="Ask my portfolio — AI assistant"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-4 bottom-4 z-50 flex max-h-[min(34rem,80vh)] flex-col overflow-hidden rounded-3xl border border-border bg-bg shadow-[0_24px_70px_-30px_rgb(var(--shadow-color)/0.55)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[23.5rem]"
            >
              <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
                <div>
                  <p className="flex items-center gap-2 font-display text-sm font-semibold text-fg">
                    <Sparkles
                      aria-hidden
                      strokeWidth={1.75}
                      className="size-4 text-accent"
                    />
                    Ask my portfolio
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {source === "fallback"
                      ? "Quick answers (AI not configured)"
                      : "AI-generated answers, grounded in verified content"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close the assistant"
                  className="-mt-1 grid size-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-fg"
                >
                  <X aria-hidden strokeWidth={1.75} className="size-4" />
                </button>
              </div>

              <div
                ref={logRef}
                className="flex-1 overflow-y-auto overscroll-contain px-5 py-4"
              >
                {messages.length === 0 ? (
                  <div>
                    <p className="text-sm leading-relaxed text-muted">
                      Ask about {profile.shortName}&apos;s experience, his stack, the
                      production incident he led, or how to get in touch.
                    </p>
                    <ul className="mt-4 flex flex-col gap-2">
                      {suggestedQuestions.map((question) => (
                        <li key={question}>
                          <button
                            type="button"
                            onClick={() => send(question)}
                            className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left text-[0.8125rem] text-fg-soft transition-colors hover:border-border-strong hover:text-fg"
                          >
                            {question}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div
                    aria-live="polite"
                    aria-atomic="false"
                    className="flex flex-col gap-4"
                  >
                    {messages.map((message, index) => (
                      <div
                        key={`${message.role}-${index}`}
                        className={cn(
                          "max-w-[88%] text-sm leading-relaxed",
                          message.role === "user"
                            ? "ml-auto rounded-2xl rounded-br-md bg-brand px-3.5 py-2.5 text-white"
                            : "text-fg-soft",
                        )}
                      >
                        {message.role === "assistant" && (
                          <span className="mb-1.5 flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.06em] text-muted uppercase">
                            <Bot aria-hidden strokeWidth={1.75} className="size-3" />
                            {source === "fallback" ? "Quick answer" : "AI-generated"}
                          </span>
                        )}
                        <span className="whitespace-pre-wrap">{message.content}</span>
                        {message.role === "assistant" &&
                          !message.content &&
                          streaming && (
                            <span className="inline-flex gap-1" aria-label="Thinking">
                              {[0, 1, 2].map((dot) => (
                                <span
                                  key={dot}
                                  className="size-1.5 animate-pulse rounded-full bg-muted"
                                  style={{ animationDelay: `${dot * 140}ms` }}
                                />
                              ))}
                            </span>
                          )}
                      </div>
                    ))}
                  </div>
                )}

                {error && (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-fg-soft"
                  >
                    {error}
                  </p>
                )}
              </div>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  void send(input);
                }}
                className="border-t border-border px-4 py-3"
              >
                <label htmlFor="assistant-input" className="sr-only">
                  Ask a question about {profile.name}
                </label>
                <div className="flex items-end gap-2">
                  <textarea
                    id="assistant-input"
                    ref={inputRef}
                    rows={1}
                    value={input}
                    maxLength={MAX_CHARS}
                    disabled={streaming}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        void send(input);
                      }
                    }}
                    placeholder="Ask a question…"
                    className="max-h-24 min-h-10 flex-1 resize-none bg-transparent py-2 text-sm text-fg placeholder:text-muted focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={streaming || !input.trim()}
                    aria-label="Send question"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-white transition-colors hover:bg-brand-hover disabled:opacity-40"
                  >
                    <ArrowUp aria-hidden strokeWidth={2.25} className="size-4" />
                  </button>
                </div>
                <p className="mt-1.5 text-[0.6875rem] text-muted">
                  Answers are AI-generated and can be wrong — email{" "}
                  {profile.email} to confirm anything that matters.
                </p>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
