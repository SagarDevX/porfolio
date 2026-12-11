"use client";
import { useState } from "react";
import { IconCalendarEvent, IconArrowNarrowRightDashed } from "@tabler/icons-react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
};

type Rect = { top: number; height: number };

export default function BlogSection({ posts }: { posts: Post[] }) {
  const [rect, setRect] = useState<Rect | null>(null);

  const activate = (el: HTMLElement) => {
    setRect({ top: el.offsetTop, height: el.offsetHeight });
  };

  return (
    <motion.section
      className="mx-auto w-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div
        className="relative mt-3 flex flex-col gap-2"
        onMouseLeave={() => setRect(null)}
      >
        <AnimatePresence>
          {rect && (
            <motion.div
              className="pointer-events-none absolute left-0 right-0 rounded-2xl bg-neutral-200 dark:bg-neutral-800 md:-translate-x-4"
              initial={{ opacity: 0, top: rect.top, height: rect.height }}
              animate={{ opacity: 1, top: rect.top, height: rect.height }}
              exit={{ opacity: 0 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 25,
                opacity: { duration: 0.15 },
              }}
            />
          )}
        </AnimatePresence>

        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            onMouseEnter={(e) => activate(e.currentTarget)}
            onFocus={(e) => activate(e.currentTarget)}
            onBlur={() => setRect(null)}
            className="relative z-10 block md:-translate-x-4"
          >
            <div className="flex flex-row items-start justify-between gap-4 px-4 py-2">
              <div>
                <h3 className="text-lg font-semibold leading-tight text-primary">
                  {post.title}
                </h3>

                <p className="text-base leading-[1.7] tracking-tight text-secondary">
                  {post.description}
                </p>

                <p className="flex flex-row items-center text-xs text-neutral-400">
                  <IconCalendarEvent stroke={1} size={18} /> {post.date}
                </p>
              </div>

              <div className="flex w-8 flex-col items-center text-xs text-neutral-400 md:w-24 md:flex-row">
                <p>Read more</p>
                <IconArrowNarrowRightDashed stroke={1} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </motion.section>
  );
}