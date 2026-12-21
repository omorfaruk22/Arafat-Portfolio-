"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Cpu, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import SectionHeading from "./SectionHeading";
import { projects } from "@/lib/data";

type Project = (typeof projects)[number];

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  const close = useCallback(() => setActive(null), []);

  // Lock scroll while the modal is open; close on Escape.
  useEffect(() => {
    if (!active) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, close]);

  return (
    <section id="projects" className="section-pad bg-surface dark:bg-navy-950/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="Engineering Portfolio"
          title="Featured Projects"
          description="Hands-on builds across IoT automation, robotics, and wireless control — designed, wired, and programmed from scratch."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover dark:border-navy-700/50 dark:bg-navy-800/60"
            >
              {/* Project illustration */}
              <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent"
                />
                <span className="absolute left-3 top-3 rounded-full bg-navy-950/70 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300 backdrop-blur-sm">
                  Project {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-lg font-bold leading-snug text-navy-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="tag !px-2.5 !py-0.5 !text-[11px]">
                      {tech}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setActive(project)}
                  className="mt-5 inline-flex items-center gap-1.5 self-start rounded-lg text-sm font-semibold text-electric-600 transition-colors hover:text-electric-700 dark:text-cyan-300 dark:hover:text-cyan-200"
                  aria-label={`View details of ${project.title}`}
                >
                  View Details
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project details modal */}
      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative max-h-[86vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-navy-600 dark:bg-navy-900 sm:p-8"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close project details"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:text-navy-900 dark:border-navy-600 dark:text-slate-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-navy-900">
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 640px) 90vw, 480px"
                  className="object-cover"
                />
              </div>

              <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric-600 dark:text-cyan-400">
                Featured Project
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 text-2xl font-bold text-navy-900 dark:text-white"
              >
                {active.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {active.description}
              </p>

              <div className="mt-5">
                <h4 className="flex items-center gap-2 text-sm font-bold text-navy-900 dark:text-white">
                  <Cpu aria-hidden="true" className="h-4 w-4 text-electric-500 dark:text-cyan-400" />
                  Project Details
                </h4>
                <ul className="mt-3 space-y-2">
                  {active.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 rounded-lg bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-600 dark:bg-navy-800/70 dark:text-slate-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-500 dark:bg-cyan-400"
                      />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <h4 className="text-sm font-bold text-navy-900 dark:text-white">
                  Technologies Used
                </h4>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {active.technologies.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <button type="button" onClick={close} className="btn-secondary mt-6 w-full">
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
