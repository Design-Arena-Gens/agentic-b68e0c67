"use client";

import { useMemo, useRef, useState } from "react";
import { Loader2, Send, Sparkles } from "lucide-react";
import { v4 as uuid } from "uuid";

type Role = "user" | "assistant";

type ChatMessage = {
  id: string;
  role: Role;
  content: string;
};

const PERSONAS = [
  {
    id: "nova",
    title: "Nova · Conversational",
    description: "Empathetic dialogue, grounded research, actionable summaries.",
  },
  {
    id: "pulse",
    title: "Pulse · Tactical",
    description: "Sharp analysis, contrarian viewpoints, insight prioritization.",
  },
  {
    id: "visionary",
    title: "Visionary · Cinematic",
    description: "Story-first ideation for narrative-driven video concepts.",
  },
  {
    id: "atelier",
    title: "Atelier · Visual",
    description: "Image-forward exploration, moodboards, material studies.",
  },
];

const INITIAL_GREETING: ChatMessage = {
  id: uuid(),
  role: "assistant",
  content:
    "Welcome to Agentic Studio. Drop a brief, product spec, or creative idea and I’ll orchestrate insights across conversation, cinematic storyboards, and concept imagery.",
};

export function ChatAgent() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [input, setInput] = useState("");
  const [activePersona, setActivePersona] = useState<string>(PERSONAS[0]!.id);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const personaDescriptor = useMemo(() => {
    const persona = PERSONAS.find((candidate) => candidate.id === activePersona);
    return persona?.title ?? "Nova · Conversational";
  }, [activePersona]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: uuid(),
      role: "user",
      content: trimmed,
    };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mode: activePersona,
          messages: nextMessages.slice(-8).map(({ role, content }) => ({
            role,
            content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const payload = (await response.json()) as { output: string };

      const assistantMessage: ChatMessage = {
        id: uuid(),
        role: "assistant",
        content: payload.output,
      };

      setMessages((current) => [...current, assistantMessage]);
    } catch (error) {
      const assistantMessage: ChatMessage = {
        id: uuid(),
        role: "assistant",
        content:
          error instanceof Error
            ? `⚠️ I couldn't reach the orchestration engine. Here's what I recommend: ${error.message}.`
            : "⚠️ Something went wrong while contacting the orchestration engine.",
      };
      setMessages((current) => [...current, assistantMessage]);
    } finally {
      setIsLoading(false);
      requestAnimationFrame(() => {
        containerRef.current?.scrollTo({
          top: containerRef.current.scrollHeight,
          behavior: "smooth",
        });
      });
    }
  };

  return (
    <section className="grid h-full w-full grid-rows-[auto,1fr,auto] gap-4 rounded-3xl border border-white/10 bg-white/80 p-6 shadow-xl shadow-black/5 backdrop-blur-md transition dark:border-white/10 dark:bg-black/40">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
            Conversational Orchestrator
          </p>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            {personaDescriptor}
          </h2>
        </div>
        <Sparkles className="h-8 w-8 text-emerald-500" />
      </header>

      <div
        ref={containerRef}
        className="relative flex h-80 flex-col gap-3 overflow-y-auto rounded-2xl border border-slate-200/60 bg-white/70 p-4 text-sm leading-relaxed text-slate-700 shadow-inner dark:border-white/10 dark:bg-black/50 dark:text-slate-200"
      >
        {messages.map((message) => (
          <article
            key={message.id}
            className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
              message.role === "user"
                ? "ml-auto bg-gradient-to-r from-sky-500 to-blue-500 text-white"
                : "mr-auto bg-slate-100/60 text-slate-800 backdrop-blur dark:bg-white/10 dark:text-slate-100"
            }`}
          >
            {message.content}
          </article>
        ))}
        {isLoading && (
          <article className="mr-auto flex max-w-[70%] items-center gap-2 rounded-2xl bg-slate-100/60 px-4 py-3 text-slate-700 dark:bg-white/10 dark:text-slate-200">
            <Loader2 className="h-4 w-4 animate-spin" />
            Synthesizing response…
          </article>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          {PERSONAS.map((persona) => (
            <button
              key={persona.id}
              type="button"
              onClick={() => setActivePersona(persona.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                persona.id === activePersona
                  ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-600 dark:border-emerald-400/60 dark:bg-emerald-400/10 dark:text-emerald-300"
                  : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 dark:border-white/10 dark:bg-black/50 dark:text-slate-400"
              }`}
            >
              {persona.title.split("·")[0]?.trim()}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 shadow-sm focus-within:border-slate-400 dark:border-white/10 dark:bg-black/50">
          <input
            className="flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
            placeholder="Describe a product, world, or concept to orchestrate…"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            <Send className="h-4 w-4" />
            Send
          </button>
        </div>
      </form>
    </section>
  );
}
