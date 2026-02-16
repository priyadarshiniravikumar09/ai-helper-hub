"use client";

import { useState } from "react";
import { Loader } from "@/components/Loader";
import { ResultBox } from "@/components/ResultBox";
import { useToast } from "@/components/ToastProvider";

export default function RoadmapGeneratorPage() {
  const [careerGoal, setCareerGoal] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!careerGoal.trim()) {
      showToast("Please enter a career goal.");
      return;
    }
    setLoading(true);
    setResult("");
    try {
      const prompt = `You are a career coach. Create a step-by-step learning and career roadmap for someone who wants to achieve this goal: "${careerGoal}".

Include:
1. Phases or stages (e.g. Foundation, Intermediate, Advanced)
2. Key skills and topics to learn in each phase
3. Suggested free or low-cost resources (courses, books, practice platforms) where applicable
4. Milestones and how to measure progress
Use clear headings and bullet points. Make it actionable.`;
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setResult(data.result);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Career Roadmap Generator</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        Enter your career goal to get a step-by-step roadmap with resources.
      </p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Career goal</label>
          <input
            type="text"
            value={careerGoal}
            onChange={(e) => setCareerGoal(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 placeholder-zinc-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            placeholder="e.g. Full-stack developer, Product Manager"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600"
        >
          {loading ? "Generating..." : "Generate Roadmap"}
        </button>
      </form>
      {loading && <Loader />}
      {result && !loading && <div className="mt-6"><ResultBox result={result} title="Roadmap" /></div>}
    </div>
  );
}
