"use client";

import { useState } from "react";
import { Loader } from "@/components/Loader";
import { ResultBox } from "@/components/ResultBox";
import { useToast } from "@/components/ToastProvider";

export default function WeatherTipsPage() {
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim()) {
      showToast("Please enter a location.");
      return;
    }
    setLoading(true);
    setResult("");
    try {
      const prompt = `You are a farming and weather advisor. The user is asking for weather-based farming suggestions for this location: "${location}".

Provide general weather-based farming advice that could apply to such a region (since we don't have live weather data, use typical seasonal patterns):
1. Best practices for irrigation based on typical weather
2. Crop timing and seasonal suggestions
3. Extreme weather preparedness (heat, cold, heavy rain, drought)
4. Soil and pest considerations related to weather
Use clear headings and bullet points. Mention that for real-time advice they should check local weather forecasts.`;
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
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Weather-based Farming Tips</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        Get farming suggestions based on typical weather for your location.
      </p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 placeholder-zinc-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            placeholder="e.g. Punjab, India or Midwest USA"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600"
        >
          {loading ? "Generating..." : "Get Weather Tips"}
        </button>
      </form>
      {loading && <Loader />}
      {result && !loading && <div className="mt-6"><ResultBox result={result} title="Weather Tips" /></div>}
    </div>
  );
}
