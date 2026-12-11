"use client"
import Container from "./container";
import { IconBrandX, IconMail, IconBrandLinkedin, IconBrandGithub } from '@tabler/icons-react';
import FigmaSelect from "./FigmaSelect";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react"
import BlogSection from "./BlogSection";
import Projects from "./Projects";
import TechStack from "./TechStack";
import Quote from "./Quote";
import Footer from "./Footer";

type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
};

const socialMedia = [
  {
    title: "Email",
    icon: IconMail,
    href: "https://mail.google.com/mail/u/0/?fs=1&to=sagarpundir25@gmail.com&tf=cm"
  },
  {
    title: "x",
    icon: IconBrandX,
    href: "https://x.com/SagaaDev"
  },
  {
    title: "LinkedIn",
    icon: IconBrandLinkedin,
    href: "https://www.linkedin.com/in/sagaadev/"
  },
  {
    title: "Github",
    icon: IconBrandGithub,
    href: "https://github.com/SagarDevX"
  },
]

const HomeClient = ({ posts }: { posts: Post[] }) => {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <Container className="min-h-screen flex flex-col gap-8 ">

      <div className=" flex flex-row gap-4 mt-16 md:mt-8">
        <div className=" w-full flex flex-col sm:flex-row gap-1 justify-between mt-16">

          <div>
            <h1 className="text-primary text-3xl sm:text-4xl font-semibold tracking-[-0.5]">
              Sagar Pundir
            </h1>
            <div className="flex flex-row gap-3 text-sm text-secondary ">
              <h2>•Developer</h2>
              <h2>•Builder</h2>
            </div>
          </div>

          <div className="flex flex-row gap-2 py-1 sm:py-2 text-secondary dark:text-black-800  h-fit w-fit px-2 sm:px-4 rounded-3xl ">
            {socialMedia.map(({ icon: Icon, href, title }, idx) => (
              <div className="relative"
                key={idx}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}>
                <Link
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="cursor-pointer hover:text-primary  dark:text-neutral-500 transition-all duration-300 ease-in-out" size={24} />
                </Link>

                <AnimatePresence>
                  {hovered === idx && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: 8 }}
                      transition={{ duration: 0.3, type: "spring", stiffness: 450, damping: 20 }}
                      className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-neutral-100 dark:text-neutral-800 dark:bg-white px-2 py-1 text-xs rounded-md">
                      {title}
                      <div
                        className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-primary dark:bg-white"
                      />
                    </motion.div>)}
                </AnimatePresence>
              </div>

            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 text-secondary leading-loose text-base">
        <p className="leading-[2.2]">
          I'm a developer who loves to <FigmaSelect>design</FigmaSelect> and{" "}
          <span className="rounded   px-2 py-0.5 font-mono text-[0.9em] text-emerald-600 bg-emerald-100">
            &gt;code
            <span className="ml-px inline-block h-0.5 w-[0.55em] animate-blink bg-current align-baseline" />
          </span>
          , turning ideas into interfaces from first sketch to shipped product. I
          learned by breaking things, reading the docs, and figuring out how systems
          work under the surface.
        </p>
        <p>
          I care about clean code, simple solutions, and shipping real products.
        </p>
        <p>
          I'm into tech, the gym, books, and anime.
        </p>

      </div>

      <div className="flex flex-col gap-0 pt-4 border-t border-gray-200 dark:border-neutral-800 ">
        <h1 className="text-xl text-primary font-bold text-shadow-2xs tracking-tight leading-tight">Builds</h1>
        <p className="text-secondary leading-loose text-base">Ideas turned into working code</p>
      </div>
      <Projects />

      <div className="pt-4 border-t border-gray-200 dark:border-neutral-800">
        <div className="flex flex-col gap-0">
          <h1 className="text-xl text-primary font-bold text-shadow-2xs tracking-tight leading-tight">Blogs</h1>
          <p className="text-secondary leading-loose text-base">What I learn, I write down.</p>
        </div>
        <BlogSection posts={posts} />
        <div className='w-full text-center mt-6'>
          <Link href="/blog" className="text-sm border border-neutral-300 p-2 rounded-lg hover:shadow transition-all duration-300 ease-in-out ">
            Show all blogs
          </Link>
        </div>
      </div>

      <TechStack />
      <Quote />
      <Footer />

    </Container>

  )
}

export default HomeClient