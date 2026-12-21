"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section-pad bg-white dark:bg-surface-dark">
      <div className="container-x">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical Expertise"
          description="A practical toolkit built through coursework, self-driven projects, and industrial support work."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category, index) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
              className="card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-7"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white ring-1 ring-electric-500/30 dark:bg-electric-600 dark:ring-cyan-400/30">
                  <category.icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="tag transition-all duration-200 hover:-translate-y-0.5 hover:border-electric-400 hover:text-electric-600 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
