import Link from "next/link";
import { Sprout, Bug, CloudRain } from "lucide-react";
import { ToolCard } from "@/components/ToolCard";

const tools = [
  {
    title: "Crop Advice",
    description: "Get AI recommendations for crops based on soil type, season, and location.",
    href: "/tools/crop-advice",
    icon: Sprout,
  },
  {
    title: "Disease Checker",
    description: "Upload a crop image for AI-powered disease analysis and treatment suggestions.",
    href: "/tools/disease-checker",
    icon: Bug,
  },
  {
    title: "Weather Tips",
    description: "Weather-based farming suggestions for your area.",
    href: "/tools/weather-tips",
    icon: CloudRain,
  },
];

export default function FarmerDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Farmer Dashboard</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        Choose a tool to get AI-powered farming insights.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.href} {...tool} />
        ))}
      </div>
    </div>
  );
}
