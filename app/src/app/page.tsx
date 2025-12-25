import { AutomationOrchestrator } from "@/components/automation-orchestrator";
import { ChatAgent } from "@/components/chat-agent";
import { Hero } from "@/components/hero";
import { ImageConceptLab } from "@/components/image-concept-lab";
import { VideoStoryboard } from "@/components/video-storyboard";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-40 blur-[120px]">
        <div className="absolute -top-20 left-20 h-72 w-72 rounded-full bg-sky-500/40" />
        <div className="absolute bottom-0 right-10 h-80 w-80 rounded-full bg-violet-500/40" />
        <div className="absolute top-1/3 right-1/3 h-64 w-64 rounded-full bg-emerald-500/30" />
      </div>
      <main className="relative mx-auto flex min-h-screen w-full max-w-[1200px] flex-col gap-12 px-6 py-16 sm:px-10 lg:px-12">
        <Hero />
        <section className="grid gap-8 xl:grid-cols-[1.25fr,0.95fr]">
          <VideoStoryboard />
          <ChatAgent />
        </section>
        <section className="grid gap-8 xl:grid-cols-[1.05fr,0.95fr]">
          <ImageConceptLab />
          <AutomationOrchestrator />
        </section>
        <footer className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} Agentic Studio. Crafted for web-native creativity.</span>
          <span className="uppercase tracking-[0.28em]">Sora · ChatGPT · Grok · Leonardo</span>
        </footer>
      </main>
    </div>
  );
}
