"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import DownloadCVButton from "./DownloadCVButton";
import ProfileImage from "./ProfileImage";
import { profile } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

type Props = { hasProfilePhoto: boolean };

export default function Hero({ hasProfilePhoto }: Props) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-surface dark:bg-surface-dark"
    >
      {/* Decorative technical backdrop */}
      <div aria-hidden="true" className="absolute inset-0 bg-grid" />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-electric-500/10 blur-3xl dark:bg-cyan-400/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-electric-500/40 to-transparent"
      />

      <div className="container-x relative pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left: introduction */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.p
              variants={item}
              className="flex items-center gap-3 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-electric-600 dark:text-cyan-400"
            >
              <span aria-hidden="true" className="h-px w-10 bg-electric-500 dark:bg-cyan-400" />
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-4 text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              Md. Arafat{" "}
              <span className="text-gradient">Rahman</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-4 text-lg font-semibold text-electric-600 sm:text-xl dark:text-cyan-300"
            >
              {profile.title}
            </motion.p>

            <motion.p
              variants={item}
              className="mt-3 font-mono text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400"
            >
              Industrial Automation
              <span aria-hidden="true" className="mx-2 text-electric-500 dark:text-cyan-400">
                |
              </span>
              Embedded Systems
              <span aria-hidden="true" className="mx-2 text-electric-500 dark:text-cyan-400">
                |
              </span>
              IoT Developer
            </motion.p>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[1.0625rem] dark:text-slate-300"
            >
              {profile.heroIntro}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-7 inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-electric-200 bg-electric-50 px-4 py-2 text-xs font-semibold leading-snug text-electric-700 dark:border-electric-500/30 dark:bg-electric-500/10 dark:text-cyan-300"
            >
              <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric-500 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-500" />
              </span>
              {profile.availability}
            </motion.div>

            <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">
                Explore My Work
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <DownloadCVButton variant="secondary" />
            </motion.div>
          </motion.div>

          {/* Right: profile photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <ProfileImage hasPhoto={hasProfilePhoto} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
