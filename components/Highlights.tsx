"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { professionalHighlights } from "@/lib/data";

export default function Highlights() {
  return (
    <section className="section-pad relative overflow-hidden bg-navy-900 dark:bg-navy-950">
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-70" />
      <div
        aria-hidden="true"
        className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-electric-600/20 blur-3xl dark:bg-cyan-400/10"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="Practice Areas"
          title="Professional Highlights"
          description="Core areas of hands-on engineering experience across automation, electrical work, and embedded IoT."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {professionalHighlights.map((highlight, index) => (
            <motion.article
              key={highlight.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.08]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/25 transition-colors duration-300 group-hover:bg-cyan-400 group-hover:text-navy-950">
                <highlight.icon aria-hidden="true" className="h-[22px] w-[22px]" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">
                {highlight.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {highlight.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
