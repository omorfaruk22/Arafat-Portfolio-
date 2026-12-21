"use client";

import { Download } from "lucide-react";
import { profile } from "@/lib/data";

type Props = {
  variant?: "primary" | "secondary" | "ghost-light";
  className?: string;
};

const variants: Record<NonNullable<Props["variant"]>, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  "ghost-light":
    "inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-cyan-400/60 hover:bg-white/15 active:scale-[0.98]",
};

export default function DownloadCVButton({
  variant = "primary",
  className = "",
}: Props) {
  return (
    <a
      href={profile.cvHref}
      download
      aria-label="Download CV of Md. Arafat Rahman"
      className={`${variants[variant]} ${className}`}
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      Download CV
    </a>
  );
}
