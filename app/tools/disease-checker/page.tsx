"use client";

import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { Loader } from "@/components/Loader";
import { ResultBox } from "@/components/ResultBox";
import { useToast } from "@/components/ToastProvider";

export default function DiseaseCheckerPage() {
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      showToast("Please upload an image file (JPEG, PNG).");
      return;
    }
    setFile(f);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() && !file) {
      showToast("Please add an image and/or a description of the crop/problem.");
      return;
    }
    setLoading(true);
    setResult("");
    try {
      let imageBase64: string | undefined;
      let mimeType: string | undefined;
      if (file && preview) {
        imageBase64 = preview;
        mimeType = file.type === "image/png" ? "image/png" : "image/jpeg";
      }
      const prompt = `You are an expert in crop diseases and plant health. ${file ? "Analyze the uploaded crop/plant image." : ""} ${description ? `Additional context from the farmer: ${description}` : ""}

Provide: 
1. Likely disease or pest (if any) with confidence level
2. Possible causes
3. Recommended treatment (chemical and organic options)
4. Prevention tips for the future
Use clear headings and bullet points.`;
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, imageBase64, mimeType }),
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
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Crop Disease Checker</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        Upload a crop image and add a description for AI-powered analysis.
      </p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Upload image</label>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={onFileChange}
            className="mt-1 hidden"
          />
          {!preview ? (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-zinc-300 bg-zinc-50 py-8 text-zinc-600 transition hover:border-emerald-400 hover:bg-emerald-50/50 dark:border-zinc-600 dark:bg-zinc-800/50 dark:text-zinc-400 dark:hover:border-emerald-600 dark:hover:bg-emerald-900/20"
            >
              <Upload className="h-6 w-6" /> Click to upload image
            </button>
          ) : (
            <div className="relative mt-1 inline-block">
              <img src={preview} alt="Preview" className="max-h-48 rounded-lg border border-zinc-200 object-contain dark:border-zinc-700" />
              <button type="button" onClick={clearFile} className="absolute -right-2 -top-2 rounded-full bg-zinc-800 p-1 text-white hover:bg-zinc-700 dark:bg-zinc-700 dark:hover:bg-zinc-600">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Description (optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 placeholder-zinc-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            placeholder="Crop name, symptoms, location, etc."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600"
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </form>
      {loading && <Loader />}
      {result && !loading && <div className="mt-6"><ResultBox result={result} title="Analysis" /></div>}
    </div>
  );
}
