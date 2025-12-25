"use client";

import { useState } from "react";
import {
  Bot,
  LayoutGrid,
  MessageCircle,
  Sparkles,
  Video,
  Wand2,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: <MessageCircle className="h-5 w-5 text-emerald-400" />,
    title: "Conversational Fusion",
    description:
      "Research, critique, and craft production-ready copy in a hybrid ChatGPT × Grok voice.",
  },
  {
    icon: <Video className="h-5 w-5 text-sky-400" />,
    title: "Cinematic Story Beats",
    description:
      "Generate Sora-inspired camera direction, motion cues, and lighting rhythms in seconds.",
  },
  {
    icon: <Wand2 className="h-5 w-5 text-violet-400" />,
    title: "Leonardo Concepting",
    description:
      "Translate briefs into color palettes, materials, and board-ready prompt scaffolds.",
  },
];

export function Hero() {
  const [showDetails, setShowDetails] = useState(true);

  return (
    <section className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/80 to-black p-1 shadow-2xl shadow-black/40">
      <div className="relative flex flex-col gap-8 rounded-[2.5rem] bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(124,58,237,0.25),_transparent_45%)] px-8 py-12 md:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-white/70">
            <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
            Agentic Studio
          </span>
          <button
            type="button"
            onClick={() => setShowDetails((state) => !state)}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            {showDetails ? "Hide Capability Grid" : "Show Capability Grid"}
          </button>
        </div>

        <div className="max-w-3xl space-y-6">
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
            Orchestrate product narratives across chat, video, and imagery with a
            single AI conductor.
          </h1>
          <p className="text-lg leading-relaxed text-white/70 md:text-xl">
            Agentic Studio fuses the immediacy of Grok, the polish of ChatGPT,
            the cinematic mind of Sora, and the visual intuition of Leonardo into
            a unified creation workspace ready for launch on Vercel.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">
              <Bot className="h-4 w-4" />
              Launch Agent
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/30 px-5 py-2 text-sm font-semibold text-white transition hover:border-white/60">
              Explore Roadmap
            </button>
          </div>
        </div>

        {showDetails && (
          <div className="grid gap-4 md:grid-cols-3">
            {HIGHLIGHTS.map((highlight) => (
              <article
                key={highlight.title}
                className="rounded-3xl border border-white/10 bg-black/40 p-5 text-sm text-white/70 shadow-lg shadow-black/30"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5">
                    {highlight.icon}
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {highlight.title}
                  </h3>
                </div>
                <p className="mt-3 leading-relaxed">{highlight.description}</p>
              </article>
            ))}
          </div>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-[3rem] border border-white/10" />
    </section>
  );
}
