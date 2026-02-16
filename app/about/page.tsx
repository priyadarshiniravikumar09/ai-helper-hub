import { Leaf, GraduationCap, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">About AI Helper Hub</h1>
      <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
        AI Helper Hub is an AI-powered platform built to support <strong>farmers</strong> and <strong>students</strong> with practical, day-to-day tasks.
      </p>

      <div className="mt-10 space-y-8">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/40">
            <Leaf className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">For Farmers</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Get crop advice based on soil and season, check crop diseases with image upload, and receive weather-based farming suggestions for your location.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/40">
            <GraduationCap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">For Students</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Generate study notes, build resume content, practice with interview questions, and create career roadmaps—all powered by AI.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/40">
            <Sparkles className="h-6 w-6 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Powered by AI</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              We use Google Gemini AI to provide relevant, actionable advice. Results are generated on demand and are for guidance only—always use your judgment and local expertise where it matters.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
