import { Loader2 } from "lucide-react";

export function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50/80 p-8 dark:border-zinc-700 dark:bg-zinc-800/50">
      <Loader2 className="h-10 w-10 animate-spin text-emerald-600 dark:text-emerald-400" />
      <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
        AI is generating your result...
      </p>
    </div>
  );
}
