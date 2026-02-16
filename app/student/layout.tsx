import Link from "next/link";
import { BookOpen, FileText, MessageCircle, Map, Home } from "lucide-react";

const links = [
  { href: "/tools/study-notes", label: "Study Notes", icon: BookOpen },
  { href: "/tools/resume-builder", label: "Resume Builder", icon: FileText },
  { href: "/tools/interview-questions", label: "Interview Questions", icon: MessageCircle },
  { href: "/tools/roadmap-generator", label: "Roadmap Generator", icon: Map },
];

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-56">
          <nav className="sticky top-24 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
            <Link
              href="/"
              className="mb-4 flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400"
            >
              <Home className="h-4 w-4" /> Home
            </Link>
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-emerald-50 hover:text-emerald-700 dark:text-zinc-300 dark:hover:bg-emerald-900/30 dark:hover:text-emerald-400"
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
