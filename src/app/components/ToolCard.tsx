"use client";

import { type LucideProps } from "lucide-react";

interface ToolCardProps {
  icon: React.ComponentType<LucideProps>;
  title: string;
  description: string;
  isNew?: boolean;
  iconBgColor?: string;
}

export default function ToolCard({
  icon: Icon,
  title,
  description,
  isNew = false,
  iconBgColor = "bg-gray-200",
}: ToolCardProps) {
  return (
    <div className="flex items-center gap-2 py-4">
      <div
        className={`w-10 h-10 p-2 rounded-lg flex items-center justify-center ${iconBgColor}`}
      >
        <Icon className="w-6 h-6 text-white-neutral" />
      </div>

      <div className="flex-grow">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-sm text-muted">{title}</h3>
          {isNew && (
            <span className="bg-blue-100 text-blue-600 text-xs font-semibold rounded-full px-2 py-0.5">
              New
            </span>
          )}
        </div>
        <p className="text-xs text-primary-foreground">{description}</p>
      </div>

      <button className="bg-card text-primary hover:bg-card-foreground text-sm font-semibold rounded-full px-4 py-2 ml-auto transition-colors duration-200">
        Open
      </button>
    </div>
  );
}
