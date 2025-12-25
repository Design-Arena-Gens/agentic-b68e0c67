"use client";

import { useMemo, useState } from "react";
import { Image as ImageIcon, Palette, Sparkles } from "lucide-react";
import { v4 as uuid } from "uuid";

type ConceptCard = {
  id: string;
  title: string;
  focus: string;
  palette: string[];
  lighting: string;
  medium: string;
};

const MEDIUMS = [
  "hyperreal CGI still",
  "analog film photograph",
  "expressive oil painting",
  "vector synthwave poster",
  "ink & watercolor illustration",
  "mixed-media collage",
];

const LIGHTING = [
  "volumetric dusk light",
  "studio-grade softbox rig",
  "noon skylight bounce",
  "golden hour rim",
  "neon underglow",
  "bioluminescent ambience",
];

const PALETTE_LIBRARY = [
  ["#90CAF9", "#1E3A8A", "#FDE68A", "#F87171"],
  ["#F1F5F9", "#CBD5F5", "#7C3AED", "#0EA5E9"],
  ["#FEE2E2", "#BFDBFE", "#A7F3D0", "#F8FAFC"],
  ["#FACC15", "#FB7185", "#312E81", "#22D3EE"],
  ["#1F2937", "#4C1D95", "#E11D48", "#FBBF24"],
  ["#111827", "#6366F1", "#22C55E", "#F97316"],
];

function deriveWords(prompt: string) {
  return prompt
    .split(/\s+/)
    .filter((word) => word.length > 4)
    .slice(0, 6);
}

function createConcepts(prompt: string): ConceptCard[] {
  const words = deriveWords(prompt);
  const baseTitle = words[0] ?? "Concept";

  return [0, 1, 2].map((index) => ({
    id: uuid(),
    title: `${baseTitle} ${index + 1}`,
    focus:
      words[index + 1] ??
      ["identity", "environment", "interaction"][index % 3]!,
    palette:
      PALETTE_LIBRARY[(prompt.length + index * 3) % PALETTE_LIBRARY.length] ??
      PALETTE_LIBRARY[0]!,
    lighting:
      LIGHTING[(prompt.length + index * 5) % LIGHTING.length] ??
      LIGHTING[0]!,
    medium:
      MEDIUMS[(prompt.length + index * 7) % MEDIUMS.length] ?? MEDIUMS[0]!,
  }));
}

export function ImageConceptLab() {
  const [prompt, setPrompt] = useState(
    "Design a brand universe for an eco-conscious mobility company that uses holographic navigation."
  );

  const concepts = useMemo(() => createConcepts(prompt), [prompt]);

  return (
    <section className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/90 p-6 shadow-xl shadow-black/10 backdrop-blur dark:border-white/10 dark:bg-black/40">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
            Visual Foundry
          </p>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Leonardo Studio Concepts
          </h2>
        </div>
        <ImageIcon className="h-8 w-8 text-violet-500 dark:text-violet-300" />
      </header>

      <div className="grid gap-4 md:grid-cols-[1.2fr,2fr]">
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-black/40">
          <label className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
            Creative Directive
          </label>
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            className="min-h-[140px] resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 outline-none focus:border-violet-500 dark:border-white/10 dark:bg-black/60 dark:text-slate-100"
          />
          <p className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-900 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-200">
            Hint: include materials, lighting cues, and emotional tone for richer
            concept scaffolds.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {concepts.map((concept) => (
            <article
              key={concept.id}
              className="flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              <header className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {concept.title}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                    Focus · {concept.focus}
                  </p>
                </div>
                <Sparkles className="h-4 w-4 text-violet-400" />
              </header>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/70 bg-white/80 p-3 text-xs text-slate-600 shadow-inner dark:border-white/10 dark:bg-black/40 dark:text-slate-200">
                <Palette className="h-4 w-4" />
                Palette
              </div>
              <div className="flex gap-1 rounded-xl">
                {concept.palette.map((color) => (
                  <span
                    key={color}
                    className="h-10 flex-1 rounded-xl"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <ul className="mt-auto flex flex-col gap-2 text-xs text-slate-600 dark:text-slate-200">
                <li>
                  <strong className="font-semibold text-slate-800 dark:text-white">
                    Medium:
                  </strong>{" "}
                  {concept.medium}
                </li>
                <li>
                  <strong className="font-semibold text-slate-800 dark:text-white">
                    Lighting:
                  </strong>{" "}
                  {concept.lighting}
                </li>
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
