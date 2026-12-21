"use client";

import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education } from "@/lib/data";

const icons = [GraduationCap, School];

export default function Education() {
  return (
    <section id="education" className="section-pad bg-white dark:bg-surface-dark">
      <div className="container-x">
        <SectionHeading
          eyebrow="Academics"
          title="Educational Background"
          description="Formal technical education in electronics engineering and science."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {education.map((entry, index) => {
            const Icon = icons[index] ?? GraduationCap;
            return (
              <motion.article
                key={entry.degree}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-electric-600/5 dark:bg-cyan-400/5"
                />
                <div className="relative flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric-600/10 text-electric-600 ring-1 ring-electric-600/15 dark:bg-cyan-400/10 dark:text-cyan-300 dark:ring-cyan-400/20">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                      {index === 0 ? "Higher Education" : "Secondary Education"}
                    </p>
                    <h3 className="mt-0.5 text-lg font-bold leading-snug text-navy-900 dark:text-white">
                      {entry.degree}
                    </h3>
                  </div>
                </div>

                <dl className="relative mt-5 border-t border-slate-100 dark:border-navy-700/50">
                  {entry.fields.map((field) => {
                    const isResult = field.label === "Result";
                    return (
                      <div
                        key={field.label}
                        className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-slate-100 py-3 last:border-b-0 dark:border-navy-700/50"
                      >
                        <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          {field.label}
                        </dt>
                        <dd
                          className={`text-right text-sm font-medium ${
                            isResult
                              ? "font-semibold text-electric-600 dark:text-cyan-300"
                              : "text-slate-700 dark:text-slate-200"
                          }`}
                        >
                          {field.value}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
