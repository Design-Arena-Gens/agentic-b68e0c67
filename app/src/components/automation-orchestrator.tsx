"use client";

import { useMemo, useState } from "react";
import { BrainCircuit, CheckCircle2, PlusCircle } from "lucide-react";
import { v4 as uuid } from "uuid";

type PipelineStage = {
  id: string;
  name: string;
  description: string;
  duration: string;
  status: "ready" | "queued" | "complete";
};

const INVENTORY: PipelineStage[] = [
  {
    id: "brief-digest",
    name: "Brief Digest",
    description: "Summarise product requirements and highlight unknowns.",
    duration: "~15s",
    status: "ready",
  },
  {
    id: "persona-map",
    name: "Persona Map",
    description: "Generate audience profiles with motivations and blockers.",
    duration: "~22s",
    status: "ready",
  },
  {
    id: "story-pulse",
    name: "Story Pulse",
    description:
      "Create a hero narrative arc to align product flow with emotion.",
    duration: "~28s",
    status: "ready",
  },
  {
    id: "visual-stream",
    name: "Visual Stream",
    description: "Prepare image prompts, materials, and lighting breakdowns.",
    duration: "~18s",
    status: "ready",
  },
  {
    id: "execution-grid",
    name: "Execution Grid",
    description: "Map responsibilities across design, growth, and research.",
    duration: "~25s",
    status: "ready",
  },
];

function seedPipeline(selected: string[]): PipelineStage[] {
  if (!selected.length) {
    return INVENTORY.slice(0, 3).map((stage, index) => ({
      ...stage,
      id: uuid(),
      status: index === 0 ? "complete" : index === 1 ? "queued" : "ready",
    }));
  }

  return selected.map((key, index) => {
    const stage = INVENTORY.find((candidate) => candidate.id === key);
    if (!stage) return null;
    return {
      ...stage,
      id: uuid(),
      status: index === 0 ? "complete" : index === 1 ? "queued" : "ready",
    };
  }).filter((stage): stage is PipelineStage => Boolean(stage));
}

export function AutomationOrchestrator() {
  const [selectedStages, setSelectedStages] = useState<string[]>([
    "brief-digest",
    "story-pulse",
    "visual-stream",
  ]);

  const pipeline = useMemo(
    () => seedPipeline(selectedStages),
    [selectedStages]
  );

  const toggleStage = (id: string) => {
    setSelectedStages((current) =>
      current.includes(id)
        ? current.filter((stageId) => stageId !== id)
        : [...current, id]
    );
  };

  return (
    <section className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/20 via-white/70 to-emerald-500/20 p-6 shadow-xl shadow-black/10 backdrop-blur dark:border-white/10 dark:bg-gradient-to-br dark:from-indigo-900/40 dark:via-black/50 dark:to-emerald-900/40">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-600 dark:text-slate-300">
            Automation Router
          </p>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Multi-Agent Flow Builder
          </h2>
        </div>
        <BrainCircuit className="h-8 w-8 text-indigo-500 dark:text-indigo-300" />
      </header>

      <div className="grid gap-4 md:grid-cols-[1.3fr,2fr]">
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-black/40">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            Available Modules
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-300">
            Combine strategy, storytelling, and visual pipelines. Toggle modules
            below — the orchestrator scores ordering automatically.
          </p>
          <div className="mt-2 flex flex-col gap-2">
            {INVENTORY.map((stage) => {
              const active = selectedStages.includes(stage.id);
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => toggleStage(stage.id)}
                  className={`flex flex-col gap-1 rounded-2xl border px-4 py-3 text-left transition ${
                    active
                      ? "border-indigo-500/60 bg-indigo-500/10 text-indigo-600 dark:border-indigo-400/60 dark:bg-indigo-400/10 dark:text-indigo-200"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-black/40 dark:text-slate-300"
                  }`}
                >
                  <span className="text-sm font-semibold">{stage.name}</span>
                  <span className="text-xs leading-relaxed">
                    {stage.description}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    {stage.duration}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white/90 p-4 shadow-lg shadow-indigo-100 dark:border-white/10 dark:bg-black/40 dark:shadow-none">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Composed Flow
            </h3>
            <span className="flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-slate-900">
              <PlusCircle className="h-3.5 w-3.5" />
              {pipeline.length} Modules
            </span>
          </div>
          <ol className="flex flex-col gap-3">
            {pipeline.map((stage, index) => (
              <li
                key={stage.id}
                className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-sm leading-relaxed text-slate-600 shadow-sm dark:border-white/10 dark:bg-black/50 dark:text-slate-200"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-100">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <header className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-base font-semibold text-slate-900 dark:text-white">
                      {stage.name}
                    </span>
                    <span className="flex items-center gap-1 rounded-full border border-emerald-400/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-500 dark:border-emerald-400/50 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      {stage.status}
                    </span>
                  </header>
                  <p className="mt-1 text-xs leading-relaxed">{stage.description}</p>
                  <span className="mt-2 inline-flex rounded-full bg-slate-900/5 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-slate-400 dark:bg-white/10 dark:text-slate-300">
                    Cycle Time · {stage.duration}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
