import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface ResultBoxProps {
  result: string;
  title?: string;
}

export function ResultBox({ result, title = "Result" }: ResultBoxProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800/50">
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
        <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">{title}</span>
        <button
          type="button"
          onClick={copyToClipboard}
          className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-zinc-600 transition hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-500" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" /> Copy
            </>
          )}
        </button>
      </div>
      <div className="max-h-[420px] overflow-y-auto p-4">
        <pre className="whitespace-pre-line font-sans text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
          {result}
        </pre>
      </div>
    </div>
  );
}
