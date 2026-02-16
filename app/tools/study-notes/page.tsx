"use client";

import { useState } from "react";
import { Loader } from "@/components/Loader";
import { ResultBox } from "@/components/ResultBox";
import { useToast } from "@/components/ToastProvider";

const lengths = ["Short", "Medium", "Detailed"];

export default function StudyNotesPage() {
  const [topic, setTopic] = useState("");
  const [length, setLength] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      showToast("Please enter a topic.");
      return;
    }
    setLoading(true);
    setResult("");
    try {
      const prompt = `You are a study coach. Generate study notes for the following topic: "${topic}". Length: ${length || "Medium"}.

Include:
1. Bullet-point notes covering main concepts
2. A brief summary at the end
3. Key terms and definitions
Use clear headings. Format for easy revision.`;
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
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Study Notes Generator</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        Enter a topic and get structured notes with summary and key terms.
      </p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Topic</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 placeholder-zinc-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            placeholder="e.g. Photosynthesis, World War II"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Length</label>
          <select
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
          >
            <option value="">Select</option>
            {lengths.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600"
        >
          {loading ? "Generating..." : "Generate Notes"}
        </button>
      </form>
      {loading && <Loader />}
      {result && !loading && <div className="mt-6"><ResultBox result={result} title="Study Notes" /></div>}
    </div>
  );
}
