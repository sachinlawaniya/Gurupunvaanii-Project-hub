import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, HardHat, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/coming-soon")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow" },
      { title: "Coming Soon — Guru Punvaanii" },
    ],
  }),
  component: ComingSoon,
});

function ComingSoon() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-slate-950 text-white font-sans selection:bg-amber-500/30">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] translate-x-1/2 translate-y-1/2 rounded-full bg-blue-500/10 blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* Content */}
      <div 
        className={`relative z-10 flex flex-col items-center text-center px-6 transition-all duration-1000 ease-out transform ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
        }`}
      >
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-600/5 shadow-[0_0_40px_rgba(251,191,36,0.15)] border border-amber-500/20">
          <HardHat className="h-10 w-10 text-amber-400 drop-shadow-md" />
        </div>
        
        <h1 className="mb-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white/90 to-white/50 drop-shadow-sm">
          Experience Center
          <br className="hidden sm:block" /> Under Development
        </h1>
        
        <p className="mx-auto mb-10 max-w-lg text-base sm:text-lg text-slate-400 font-medium">
          We are currently crafting a fully immersive digital experience for this project. Stay tuned as we build something extraordinary.
        </p>

        <Link
          to="/"
          className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 px-8 py-3.5 font-bold text-slate-950 shadow-[0_0_40px_rgba(251,191,36,0.3)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(251,191,36,0.5)] focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-slate-950"
        >
          <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
            <div className="relative h-full w-8 bg-white/30" />
          </div>
          <ArrowLeft className="size-5 transition-transform group-hover:-translate-x-1" />
          <span>Return to Dashboard</span>
          <Sparkles className="absolute right-3 top-1/2 -translate-y-1/2 size-4 opacity-0 transition-opacity group-hover:opacity-100 text-slate-900/50" />
        </Link>
      </div>
    </main>
  );
}
