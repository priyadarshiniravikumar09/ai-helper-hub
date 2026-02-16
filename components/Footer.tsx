import Link from "next/link";
import { Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-semibold text-emerald-600 dark:text-emerald-400"
          >
            <Leaf className="h-5 w-5" />
            AI Helper Hub
          </Link>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
            <Link href="/about" className="hover:text-emerald-600 dark:hover:text-emerald-400">
              About
            </Link>
            <Link href="/contact" className="hover:text-emerald-600 dark:hover:text-emerald-400">
              Contact
            </Link>
            <Link href="/farmer" className="hover:text-emerald-600 dark:hover:text-emerald-400">
              Farmer Tools
            </Link>
            <Link href="/student" className="hover:text-emerald-600 dark:hover:text-emerald-400">
              Student Tools
            </Link>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Built with Next.js and Google Gemini AI. For farmers and students.
        </p>
      </div>
    </footer>
  );
}
