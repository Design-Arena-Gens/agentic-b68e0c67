import OpenAI from "openai";
import { NextResponse } from "next/server";
import { z } from "zod";

const requestSchema = z.object({
  mode: z
    .enum(["nova", "pulse", "visionary", "atelier"])
    .optional()
    .default("nova"),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant", "system"]),
        content: z.string().min(1),
      })
    )
    .min(1),
});

const FALLBACK_TONE: Record<string, string> = {
  nova:
    "Synthesize concise strategy, cite opportunities, and provide a clear next action list.",
  pulse:
    "Highlight contrarian considerations, stress-test assumptions, and output quick experiments.",
  visionary:
    "Translate concepts into cinematic beats with camera, motion, and lighting cues.",
  atelier:
    "Deliver visual direction, palettes, materials, and composition notes for imagery.",
};

function synthesizeFallback(mode: string, prompt: string) {
  const baseTone =
    FALLBACK_TONE[mode] ??
    "Provide an insightful, structured assistant-style response with next steps.";

  const bulletPoints = [
    `Primary insight: ${prompt.slice(0, 120)}${prompt.length > 120 ? "…" : ""}`,
    "Opportunity: Prototype a fast feedback loop within 48 hours.",
    "Risk: Clarify success signals before scaling effort.",
  ];

  const expansions = [
    "Frame the idea around user emotion first, then surface technical pathways.",
    "Compose a blended crew of research, product, and visual storytelling agents to iterate together.",
    "End with shipping momentum: a tangible artefact or decision checkpoint.",
  ];

  return [
    `Mode: ${mode.toUpperCase()} · ${baseTone}`,
    "",
    ...bulletPoints.map((line) => `• ${line}`),
    "",
    "Execution Stack:",
    ...expansions.map((line, index) => `${index + 1}. ${line}`),
  ].join("\n");
}

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);

  const parsed = requestSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().formErrors.join(", ") },
      { status: 400 }
    );
  }

  const { mode, messages } = parsed.data;
  const latestUser = [...messages]
    .reverse()
    .find((message) => message.role === "user")?.content;

  const apiKey = process.env.OPENAI_API_KEY;

  if (apiKey) {
    try {
      const client = new OpenAI({ apiKey });
      const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        temperature: 0.6,
        messages: [
          {
            role: "system",
            content: `You are Agentic Studio operating in ${mode} mode. ${FALLBACK_TONE[mode]}`,
          },
          ...messages,
        ],
      });

      const output = completion.choices[0]?.message?.content?.trim();

      if (output) {
        return NextResponse.json({ output, provider: "openai" });
      }
    } catch (error) {
      console.error("OpenAI request failed:", error);
    }
  }

  const fallbackContent = synthesizeFallback(mode, latestUser ?? "No prompt provided.");
  return NextResponse.json({
    output: fallbackContent,
    provider: apiKey ? "openai-fallback" : "local",
  });
}
