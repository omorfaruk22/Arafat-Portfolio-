"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { aboutHighlights, profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section-pad bg-white dark:bg-surface-dark">
      <div className="container-x">
        <SectionHeading eyebrow="Profile" title="About Me" />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
        >
          {profile.about}
        </motion.p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {aboutHighlights.map((highlight, index) => (
            <motion.article
              key={highlight.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="card group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-electric-600/10 text-electric-600 ring-1 ring-electric-600/15 transition-colors duration-300 group-hover:bg-electric-600 group-hover:text-white dark:bg-cyan-400/10 dark:text-cyan-300 dark:ring-cyan-400/20 dark:group-hover:bg-cyan-400 dark:group-hover:text-navy-950">
                <highlight.icon aria-hidden="true" className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy-900 dark:text-white">
                {highlight.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {highlight.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
