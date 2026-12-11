
"use client";

import {
  IconBrandGit,
  IconBrandReact,
  IconBrandFramerMotion,
  IconBrandSupabase,
  IconBrandTailwind,
  IconBrandNextjs,
  IconBrandTypescript,
  IconBrandJavascript,
  IconBrandVercel,
  IconBrandOpenai,
  IconSparkles,
} from "@tabler/icons-react";

const Tech = [
  {
    name: "JavaScript",
    icon: IconBrandJavascript,
    color: "#F7DF1E",
  },
  {
    name: "TypeScript",
    icon: IconBrandTypescript,
    color: "#3178C6",
  },
  {
    name: "React",
    icon: IconBrandReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    icon: IconBrandNextjs,
    color: "#000000",
  },
  {
    name: "Tailwind",
    icon: IconBrandTailwind,
    color: "#38BDF8",
  },
  {
    name: "Git",
    icon: IconBrandGit,
    color: "#F05032",
  },
  {
    name: "Framer Motion",
    icon: IconBrandFramerMotion,
    color: "#000000",
  },
  {
    name: "Supabase",
    icon: IconBrandSupabase,
    color: "#3ECF8E",
  },
  {
    name: "Vercel",
    icon: IconBrandVercel,
    color: "#000000",
  },
  {
    name: "Claude",
    icon: IconSparkles,
    color: "#D97757",
  },
];

const TechStack = () => {
  return (
    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-neutral-800">
      <div className="flex flex-col gap-0">
        <h1 className="text-xl text-primary font-bold text-shadow-2xs tracking-tight leading-tight">
          TechStack
        </h1>
        <p className="text-secondary text-base leading-tight">
          Technologies I Use To Build
        </p>
      </div>

      <div className="flex flex-wrap gap-1 mt-8">
        {Tech.map((item, idx) => (
          <div
            className="rounded-md font-semibold transition-colors duration-200 border border-neutral-300 dark:border-neutral-700  dark:bg-neutral-900 text-primary hover:bg-neutral-300 dark:hover:bg-neutral-700 inline-flex items-center gap-1.5  px-3 py-1.5 text-sm"
            key={idx}
          >
            <item.icon
              size={20}
              stroke={1.8}
              style={{ color: item.color }}
            />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
