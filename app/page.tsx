import Link from "next/link";
import { ArrowRight, Leaf, GraduationCap, Sprout, CloudRain, Bug, BookOpen, FileText, MessageCircle, Map } from "lucide-react";
import { ToolCard } from "@/components/ToolCard";

const farmerTools = [
  {
    title: "Crop Advice",
    description: "Get AI recommendations for crops based on soil, season, and location.",
    href: "/tools/crop-advice",
    icon: Sprout,
  },
  {
    title: "Disease Checker",
    description: "Upload a crop image and get AI-powered disease analysis and suggestions.",
    href: "/tools/disease-checker",
    icon: Bug,
  },
  {
    title: "Weather Tips",
    description: "Weather-based farming suggestions for your location.",
    href: "/tools/weather-tips",
    icon: CloudRain,
  },
];

const studentTools = [
  {
    title: "Study Notes",
    description: "Generate structured notes from any topic with key points and summary.",
    href: "/tools/study-notes",
    icon: BookOpen,
  },
  {
    title: "Resume Builder",
    description: "Create professional resume content from your details.",
    href: "/tools/resume-builder",
    icon: FileText,
  },
  {
    title: "Interview Questions",
    description: "Generate practice interview questions by role and difficulty.",
    href: "/tools/interview-questions",
    icon: MessageCircle,
  },
  {
    title: "Roadmap Generator",
    description: "Get a step-by-step career roadmap for your goal.",
    href: "/tools/roadmap-generator",
    icon: Map,
  },
];

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-emerald-50 to-white dark:border-zinc-800 dark:from-emerald-950/30 dark:to-zinc-950">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
              AI Helper Hub
            </h1>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              AI-powered tools for farmers and students. Get crop advice, study notes, resume help, and more.
            </p>
            <Link
              href="/#tools"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
            >
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/40">
            <Leaf className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Farmer Tools</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Crop and weather insights powered by AI</p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {farmerTools.map((tool) => (
            <ToolCard key={tool.href} {...tool} />
          ))}
        </div>
        <div className="mt-4 flex justify-center">
          <Link
            href="/farmer"
            className="text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            Open Farmer Dashboard →
          </Link>
        </div>

        <div className="mb-10 mt-16 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/40">
            <GraduationCap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Student Tools</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Notes, resume, interviews, and roadmaps</p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {studentTools.map((tool) => (
            <ToolCard key={tool.href} {...tool} />
          ))}
        </div>
        <div className="mt-4 flex justify-center">
          <Link
            href="/student"
            className="text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            Open Student Dashboard →
          </Link>
        </div>
      </section>
    </div>
  );
}
