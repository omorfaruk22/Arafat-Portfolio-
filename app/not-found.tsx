import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-4 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-electric-600/10 text-electric-600 ring-1 ring-electric-600/20 dark:bg-cyan-400/10 dark:text-cyan-300 dark:ring-cyan-400/20">
        <Compass aria-hidden="true" className="h-7 w-7" />
      </span>
      <p className="eyebrow mt-6">Error 404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
        This page went offline.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500 sm:text-base dark:text-slate-400">
        The page you are looking for does not exist or has been moved. Head back
        to the homepage to continue exploring the portfolio.
      </p>
      <a href="/" className="btn-primary mt-8">
        Back to Home
      </a>
    </section>
  );
}
