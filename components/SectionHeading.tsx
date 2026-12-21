"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = "left",
}: Props) {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}
    >
      <p
        className={
          light
            ? "font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400"
            : "eyebrow"
        }
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-navy-900 dark:text-white"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-slate-400" : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
