"use client";

import Image from "next/image";

type Props = { hasPhoto: boolean };

/**
 * Profile frame for the hero section.
 *
 * If `public/images/profile.jpg` exists (the CV photograph), it is rendered
 * inside the frame. Otherwise a professional AR monogram placeholder with a
 * technical circuit backdrop is shown — no synthetic portrait of a person is
 * ever generated.
 */
export default function ProfileImage({ hasPhoto }: Props) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[24rem] lg:max-w-[26rem]">
      {/* Decorative glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-electric-600/25 via-cyan-400/10 to-transparent blur-2xl"
      />
      {/* Technical dashed orbit ring */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 animate-[spin_45s_linear_infinite] rounded-full border border-dashed border-electric-500/30 dark:border-cyan-400/25"
      />

      {/* Image frame */}
      <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-white bg-navy-900 shadow-glow ring-1 ring-electric-500/30 dark:border-navy-800 dark:ring-cyan-400/30">
        {hasPhoto ? (
          <Image
            src="/images/profile.jpg"
            alt="Professional profile photograph of Md. Arafat Rahman"
            fill
            priority
            sizes="(max-width: 1024px) 80vw, 416px"
            className="object-cover"
          />
        ) : (
          <>
            {/* Circuit-style backdrop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <defs>
                <radialGradient id="avatarBg" cx="50%" cy="38%" r="75%">
                  <stop offset="0%" stopColor="#13315C" />
                  <stop offset="55%" stopColor="#0E2547" />
                  <stop offset="100%" stopColor="#0A192F" />
                </radialGradient>
              </defs>
              <rect width="400" height="400" fill="url(#avatarBg)" />
              <g stroke="#3B82F6" strokeOpacity="0.28" strokeWidth="1.5">
                <path d="M40 120 H120 V80 H190" />
                <path d="M360 150 H290 V110 H235" />
                <path d="M50 300 H130 V330 H210" />
                <path d="M355 290 H280 V330 H225" />
                <path d="M80 210 H135" />
                <path d="M320 220 H265" />
              </g>
              <g fill="#22D3EE">
                <circle cx="190" cy="80" r="4" />
                <circle cx="235" cy="110" r="4" />
                <circle cx="210" cy="330" r="4" />
                <circle cx="225" cy="330" r="4" />
                <circle cx="135" cy="210" r="4" />
                <circle cx="265" cy="220" r="4" />
              </g>
              <g fill="#60A5FA" fillOpacity="0.35">
                <circle cx="70" cy="70" r="2.5" />
                <circle cx="330" cy="70" r="2.5" />
                <circle cx="70" cy="345" r="2.5" />
                <circle cx="335" cy="345" r="2.5" />
              </g>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <span className="text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
                AR
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-300/90">
                Electronics
              </span>
            </div>
          </>
        )}
      </div>

      {/* Floating tech chips */}
      <span className="absolute -left-4 top-10 hidden rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-electric-600 shadow-card lg:block dark:border-navy-600 dark:bg-navy-800 dark:text-cyan-300">
        ESP32
      </span>
      <span className="absolute -right-3 top-1/3 hidden rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-electric-600 shadow-card lg:block dark:border-navy-600 dark:bg-navy-800 dark:text-cyan-300">
        VFD
      </span>
      <span className="absolute -bottom-2 left-1/3 hidden rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-electric-600 shadow-card lg:block dark:border-navy-600 dark:bg-navy-800 dark:text-cyan-300">
        PLC
      </span>
    </div>
  );
}
