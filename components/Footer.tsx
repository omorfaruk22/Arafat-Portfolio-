import { Mail, MapPin, Phone } from "lucide-react";
import { footerDescription, navLinks, profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-navy-900 dark:border-navy-700 dark:bg-navy-950">
      <div className="container-x py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-bold text-navy-900 ring-1 ring-cyan-400/40 dark:bg-electric-600 dark:text-white">
                AR
              </span>
              <span className="text-base font-bold text-white">Arafat Rahman</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {footerDescription}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 lg:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={profile.phoneHref}
                  className="inline-flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-cyan-300"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-400" />
                  {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 break-all text-sm text-slate-400 transition-colors hover:text-cyan-300"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-400" />
                  {profile.email}
                </a>
              </li>
              <li>
                <span className="inline-flex items-center gap-2.5 text-sm text-slate-400">
                  <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-400" />
                  {profile.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © 2026 Md. Arafat Rahman. All Rights Reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
            Next.js · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
