import { BookOpen, FileText, MessageCircle, Map } from "lucide-react";
import { ToolCard } from "@/components/ToolCard";

const tools = [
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

export default function StudentDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Student Dashboard</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        Choose a tool to boost your studies and career.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <ToolCard key={tool.href} {...tool} />
        ))}
      </div>
    </div>
  );
}
