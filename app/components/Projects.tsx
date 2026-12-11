
"use client"

import { useRef } from "react"
import { motion, type Variants } from "motion/react"
import Link from "next/link"

import TechInProjects, { type Tech } from "./TechInProjects"

import {
  IconApi,
  IconBrandSupabase,
  IconBrandTailwind,
  IconBrandNextjs,
  IconBrandTypescript,
  IconBrandGithub,
  IconSparkles2,
} from "@tabler/icons-react"

type Project = {
  name: string
  description: string
  href: string
  mediaType: "video" | "image"
  media: string
  poster?: string
  tech: Tech[]
}

const projects: Project[] = [
  {
    name: "ReScan",
    description:
      "AI-powered resume and portfolio analysis with actionable career insights.",
    href: "https://rescan-ai.vercel.app/",
    mediaType: "image",
    media: "/project%20media/rescan.png",
    tech: [
      { name: "Next.js", icon: IconBrandNextjs, color: "#000000" },
      { name: "Tailwind CSS", icon: IconBrandTailwind, color: "#38BDF8" },
      { name: "Gemini API", icon: IconSparkles2, color: "#EA4335" },
    ],
  },
  {
    name: "GitScope",
    description:
      "Explore developers, analyze repositories, and uncover GitHub insights.",
    href: "https://gitscope-x.vercel.app/",
    mediaType: "image",
    media: "/project%20media/gitscope.png",
    tech: [
      { name: "Next.js", icon: IconBrandNextjs, color: "#000000" },
      { name: "TypeScript", icon: IconBrandTypescript, color: "#3178C6" },
      { name: "GitHub API", icon: IconBrandGithub, color: "#181717" },
    ],
  },
  {
    name: "CineZest",
    description:
      "Discover movies and manage personal watchlists.",
    href: "https://cinezest.vercel.app/",
    mediaType: "video",
    media: "/project%20media/cinezest%20video.mp4",
    poster: "/project%20media/cinezest.png",
    tech: [
      { name: "Next.js", icon: IconBrandNextjs, color: "#000000" },
      { name: "Supabase", icon: IconBrandSupabase, color: "#24B47E" },
      { name: "IMDb API", icon: IconApi, color: "#000000" },
    ],
  },
]

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants: Variants = {
  hidden: {
    y: 15,
    opacity: 0,
    filter: "blur(20px)",
  },
  show: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.4,
      ease: "easeInOut",
    },
  },
}

const MotionLink = motion.create(Link)

const Projects = () => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  return (
    <div className="mb-4 ">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.03, once: true }}
        className="grid grid-cols-1 md:grid-cols-3 grid-rows-1 -mt-3 gap-4 min-h-80"
      >
        {projects.map((item, idx) => (
          <MotionLink
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            variants={cardVariants}
            className="group size-full flex-wrap rounded-xl cursor-pointer transition-all duration-300 ease-in border border-transparent hover:border-neutral-300 dark:hover:border-neutral-800 hover:shadow-xs"
            onMouseEnter={() => {
              const video = videoRefs.current[idx]

              if (item.mediaType === "video" && video) {
                video.currentTime = 0
                video.play().catch(() => { })
              }
            }}
            onMouseLeave={() => {
              const video = videoRefs.current[idx]

              if (item.mediaType === "video" && video) {
                video.pause()
                video.currentTime = 0
              }
            }}
          >
            <div className="relative h-48 w-full scale-98 group-hover:scale-102 transition-transform duration-300 ease-in-out rounded-xl">
              {item.mediaType === "video" ? (
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el
                  }}
                  src={item.media}
                  poster={item.poster}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover  rounded-lg"
                />
              ) : (
                <img
                  src={item.media}
                  alt={`${item.name} project preview`}
                  loading="lazy"
                  className="h-full w-full object-cover rounded-lg"
                />
              )}
            </div>

            <div className="my-2 p-2">
              <h2 className="group-hover:translate-x-1 text-primary text-lg font-semibold transition-all duration-300 ease-in-out">
                {item.name}
              </h2>

              <p className="group-hover:translate-x-1 text-secondary text-base leading-[1.7] tracking-tight transition-all duration-300 ease-in-out">
                {item.description}
              </p>

              <TechInProjects items={item.tech} />
            </div>
          </MotionLink>
        ))}
      </motion.div>
    </div>
  )
}

export default Projects
