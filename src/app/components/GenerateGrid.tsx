"use client";

import ToolCard from "./ToolCard";
import { Wand2, MicVocalIcon, BrainCircuitIcon } from "lucide-react";

import {
  PhotoIcon,
  VideoCameraIcon,
  PaintBrushIcon,
  PencilSquareIcon,
  UserIcon,
} from "@heroicons/react/24/solid";

const tools = [
  {
    icon: PhotoIcon,
    title: "Image",
    description: "Generate images with custom styles in Flux and Ideogram.",
    isNew: true,
    iconBgColor: "bg-gray-400",
  },
  {
    icon: VideoCameraIcon,
    title: "Video",
    description: "Generate videos with Haijao, Pika, Runway, Luma and more.",
    isNew: false,
    iconBgColor: "bg-amber-400",
  },
  {
    icon: PaintBrushIcon,
    title: "Realtime",
    description: "Realtime AI rendering on a canvas. Instant feedback loops.",
    isNew: false,
    iconBgColor: "bg-blue-300",
  },
  {
    icon: Wand2,
    title: "Enhancer",
    description: "Upscale and enhance images and videos up to 22k.",
    isNew: false,
    iconBgColor: "bg-gray-500",
  },
  {
    icon: PencilSquareIcon,
    title: "Edit",
    description: "Add objects, change style, or expand photos and generations.",
    isNew: true,
    iconBgColor: "bg-purple-900",
  },
  {
    icon: MicVocalIcon,
    title: "Video Lipsync",
    description: "Lip sync any video to any audio.",
    isNew: false,
    iconBgColor: "bg-green-700",
  },
  {
    icon: UserIcon,
    title: "Motion Transfer",
    description: "Transfer motion to images and animate characters.",
    isNew: true,
    iconBgColor: "bg-black",
  },
  {
    icon: BrainCircuitIcon,
    title: "Train",
    description: "Teach Krea to replicate your style, products, or characters.",
    isNew: false,
    iconBgColor: "bg-indigo-100",
  },
];

export default function GenerateGrid() {
  return (
    <section className="mt-8 px-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-muted">Generate</h2>
        <a
          href="#"
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          Show all
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-2 gap-x-6">
        {tools.map((tool) => (
          <ToolCard key={tool.title} {...tool} />
        ))}
      </div>
    </section>
  );
}
