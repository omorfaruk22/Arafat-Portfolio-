"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import DownloadCVButton from "./DownloadCVButton";
import ThemeToggle from "./ThemeToggle";
import { navLinks, profile } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  // Track the section currently in view for the active nav indicator.
  useEffect(() => {
    const ids = navLinks.map((link) => link.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  // Lock page scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape and when resizing to desktop width.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, []);

  const handleNav = (href: string) => {
    setActive(href.slice(1));
    setOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/80 bg-white/85 shadow-sm backdrop-blur-lg dark:border-navy-700/60 dark:bg-navy-950/85"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
          {/* Brand */}
          <a
            href="#home"
            onClick={() => handleNav("#home")}
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Arafat Rahman — home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-sm font-bold text-white ring-1 ring-cyan-400/40 transition group-hover:ring-cyan-400 dark:bg-electric-600">
              AR
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-sm font-bold text-navy-900 dark:text-white">
                Arafat Rahman
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                Electronics Technology
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              const isActive = active === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNav(link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className="relative rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-electric-50 dark:bg-navy-800"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isActive
                        ? "text-electric-600 dark:text-cyan-300"
                        : "text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    {link.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <ThemeToggle />
            <DownloadCVButton className="px-4 py-2.5 text-sm" />
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy-900 transition-colors hover:border-electric-400 dark:border-navy-600 dark:bg-navy-800 dark:text-white dark:hover:border-cyan-400"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l border-slate-200 bg-white p-5 dark:border-navy-700 dark:bg-navy-950"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-sm font-bold text-white ring-1 ring-cyan-400/40 dark:bg-electric-600">
                    AR
                  </span>
                  <span className="text-sm font-bold text-navy-900 dark:text-white">
                    Arafat Rahman
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:text-electric-600 dark:border-navy-600 dark:text-slate-300 dark:hover:text-cyan-300"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-6 flex-1">
                <ul className="space-y-1">
                  {navLinks.map((link) => {
                    const id = link.href.slice(1);
                    const isActive = active === id;
                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={() => handleNav(link.href)}
                          aria-current={isActive ? "true" : undefined}
                          className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                            isActive
                              ? "bg-electric-50 text-electric-600 dark:bg-navy-800 dark:text-cyan-300"
                              : "text-slate-600 hover:bg-slate-50 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-navy-800/60 dark:hover:text-white"
                          }`}
                        >
                          {link.label}
                          <span
                            aria-hidden="true"
                            className={`font-mono text-xs ${
                              isActive
                                ? "text-electric-500 dark:text-cyan-400"
                                : "text-slate-300 dark:text-slate-600"
                            }`}
                          >
                            {isActive ? "●" : "→"}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 dark:border-navy-800">
                <DownloadCVButton className="w-full px-4 py-3 text-sm" />
                <p className="text-center font-mono text-[11px] uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  {profile.location}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
