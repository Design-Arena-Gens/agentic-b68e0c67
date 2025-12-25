"use client";

import { ChangeEvent, useMemo, useState } from "react";
import { Film, Timer, Wand2 } from "lucide-react";
import { v4 as uuid } from "uuid";

type StoryboardFrame = {
  id: string;
  beat: number;
  title: string;
  description: string;
  camera: string;
  motion: string;
  color: string;
};

const TONES = [
  { id: "cinematic", label: "Cinematic" },
  { id: "documentary", label: "Documentary" },
  { id: "playful", label: "Playful" },
  { id: "surreal", label: "Surreal" },
];

const MOTION_VOCAB = [
  "slow dolly forward",
  "aerial sweep",
  "handheld tracking",
  "crane drop",
  "orbital drift",
  "macro rack focus",
  "whip pan reveal",
];

const CAMERA_VOCAB = [
  "35mm anamorphic lens",
  "65mm vista vision",
  "FPV drone perspective",
  "steadicam glide",
  "tripod locked-off frame",
  "point-of-view framing",
  "overhead tableau",
];

const COLOR_VOCAB = [
  "deep teal & amber palette",
  "soft morning pastels",
  "chrome neon reflections",
  "warm tungsten glow",
  "muted monochrome wash",
  "high-contrast noir",
  "sun-bleached gradients",
];

const TITLING_RULES: Record<string, string[]> = {
  cinematic: [
    "Establishing Moment",
    "Inciting Motion",
    "Emotional Apex",
    "Resolution Frame",
  ],
  documentary: [
    "Context Setup",
    "Field Discovery",
    "Human Moment",
    "Closing Insight",
  ],
  playful: ["Whimsical Start", "Chaos Beat", "Unexpected Twist", "Joyful Outro"],
  surreal: [
    "Dream Entry",
    "Reality Splits",
    "Paradox Loop",
    "Waking Echo",
  ],
};

function createFrames(prompt: string, tone: string, duration: number) {
  const sentences = prompt
    .split(/[.!?]+/)
    .map((segment) => segment.trim())
    .filter(Boolean);

  const pacingInfluence = Math.max(1, Math.round(duration / 30));
  const baseTitleSet = TITLING_RULES[tone] ?? TITLING_RULES.cinematic;
  const selectedSentences = sentences.length
    ? sentences
    : ["Introduce the world", "The conflict escalates", "A twist emerges", "Resolution"];

  return new Array(4).fill(null).map((_, index) => {
    const beat = index + 1;
    const sentence = selectedSentences[index % selectedSentences.length];

    return {
      id: uuid(),
      beat,
      title: baseTitleSet[index % baseTitleSet.length] ?? `Beat ${beat}`,
      description: sentence,
      camera:
        CAMERA_VOCAB[
          (index * 3 + prompt.length + pacingInfluence) % CAMERA_VOCAB.length
        ] ??
        CAMERA_VOCAB[0]!,
      motion:
        MOTION_VOCAB[
          (prompt.length + index * 5 + pacingInfluence * 2) % MOTION_VOCAB.length
        ] ??
        MOTION_VOCAB[0]!,
      color:
        COLOR_VOCAB[
          (prompt.length + index * 7 + pacingInfluence * 3) % COLOR_VOCAB.length
        ] ??
        COLOR_VOCAB[0]!,
    } satisfies StoryboardFrame;
  });
}

export function VideoStoryboard() {
  const [prompt, setPrompt] = useState(
    "A bioluminescent city emerges as the ocean recedes, revealing floating transit lines and sky gardens."
  );
  const [tone, setTone] = useState<string>(TONES[0]!.id);
  const [duration, setDuration] = useState<number>(30);
  const [frames, setFrames] = useState<StoryboardFrame[]>(
    createFrames(
      "A bioluminescent city emerges as the ocean recedes, revealing floating transit lines and sky gardens.",
      TONES[0]!.id,
      30
    )
  );

  const secondsPerBeat = useMemo(
    () => Math.max(5, Math.round(duration / 4)),
    [duration]
  );

  const regenerate = () => {
    setFrames(createFrames(prompt, tone, duration));
  };

  return (
    <section className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/80 to-zinc-900 p-6 text-slate-100 shadow-xl shadow-black/30">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
            Cinematic Generator
          </p>
          <h2 className="text-2xl font-semibold">Sora² Storyboard Lab</h2>
        </div>
        <Film className="h-8 w-8 text-sky-400" />
      </header>

      <div className="grid gap-4 md:grid-cols-[2fr,3fr]">
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/30 p-4">
          <label className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            Prompt Blueprint
          </label>
          <textarea
            className="min-h-[140px] resize-none rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-0"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                Narrative Tone
              </label>
              <div className="flex flex-wrap gap-2">
                {TONES.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setTone(option.id)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                      tone === option.id
                        ? "border-sky-500/60 bg-sky-500/10 text-sky-200"
                        : "border-white/10 bg-black/30 text-slate-400 hover:border-white/30"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                Duration (seconds)
              </label>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm">
                <Timer className="h-4 w-4 text-slate-400" />
                <input
                  type="range"
                  min={20}
                  max={120}
                  value={duration}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    setDuration(Number(event.target.value))
                  }
                  className="flex-1"
                />
                <span className="text-sm font-semibold text-slate-200">
                  {duration}s
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={regenerate}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <Wand2 className="h-4 w-4" />
            Generate Beats
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {frames.map((frame) => (
            <article
              key={frame.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500/20 text-sm font-semibold text-sky-200">
                    {frame.beat}
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {frame.title}
                  </h3>
                </div>
                <span className="rounded-full border border-slate-500/40 px-3 py-1 text-xs font-semibold text-slate-300">
                  {secondsPerBeat}s · {tone}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-200">{frame.description}</p>
              <div className="mt-4 grid gap-2 text-xs font-medium text-slate-300 sm:grid-cols-3">
                <span>🎥 {frame.camera}</span>
                <span>🌀 {frame.motion}</span>
                <span>🎨 {frame.color}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
