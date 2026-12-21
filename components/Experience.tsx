"use client";

import { motion } from "framer-motion";
import { Briefcase, Building2, CheckCircle2, HardHat, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { experiences } from "@/lib/data";

const roleIcons: LucideIcon[] = [Briefcase, HardHat];

export default function Experience() {
  return (
    <section id="experience" className="section-pad bg-surface dark:bg-navy-950/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="Career Path"
          title="Work Experience"
          description="Practical industry exposure — from live VFD and PLC support to years of hands-on electrical project work."
        />

        <div className="relative mt-12">
          {/* Timeline spine */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[15px] top-4 w-0.5 bg-gradient-to-b from-electric-500 via-electric-500/30 to-transparent sm:left-[19px]"
          />

          <ol className="space-y-8">
            {experiences.map((exp, index) => {
              const Icon = roleIcons[index] ?? Briefcase;
              return (
                <motion.li
                  key={exp.role}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-12 sm:pl-16"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 flex h-8 w-8 items-center justify-center rounded-xl bg-electric-600 text-white shadow-lg shadow-electric-600/30 ring-4 ring-surface sm:h-10 sm:w-10 dark:ring-navy-950"
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>

                  <article className="card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover sm:p-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-electric-600/10 px-3 py-1 font-mono text-xs font-semibold text-electric-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                        {exp.period}
                      </span>
                      <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-500 dark:border-navy-600 dark:text-slate-400">
                        {exp.type}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-navy-900 sm:text-2xl dark:text-white">
                      {exp.role}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300">
                        <Building2 aria-hidden="true" className="h-4 w-4 text-electric-500 dark:text-cyan-400" />
                        {exp.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin aria-hidden="true" className="h-4 w-4 text-electric-500 dark:text-cyan-400" />
                        {exp.location}
                      </span>
                    </div>

                    <ul className="mt-5 grid gap-2.5 border-t border-slate-100 pt-5 dark:border-navy-700/50">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-electric-500 dark:text-cyan-400"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
