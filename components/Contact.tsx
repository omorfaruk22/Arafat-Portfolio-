"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import DownloadCVButton from "./DownloadCVButton";
import SectionHeading from "./SectionHeading";
import { profile } from "@/lib/data";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type ToastState = { type: "success" | "error"; message: string } | null;

const contactInfo = [
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: Phone },
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Location", value: profile.location, href: null, icon: MapPin },
] as const;

export default function Contact() {
  const [toast, setToast] = useState<ToastState>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 6500);
    return () => clearTimeout(timer);
  }, [toast]);

  const onSubmit = (data: FormValues) => {
    try {
      const body = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
      const href = `mailto:${profile.email}?subject=${encodeURIComponent(
        data.subject
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
      setToast({
        type: "success",
        message: "Your email app is opening with the message ready to send.",
      });
      reset();
    } catch {
      setToast({
        type: "error",
        message: `Could not open your email app. Please email ${profile.email} directly.`,
      });
    }
  };

  const errorFor = (field: keyof FormValues) =>
    errors[field] ? (
      <p role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
        {errors[field]?.message}
      </p>
    ) : null;

  return (
    <section
      id="contact"
      className="section-pad relative overflow-hidden bg-surface dark:bg-navy-950/60"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-60" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          description="Have an engineering project, technical opportunity, or collaboration in mind? Feel free to get in touch."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          {/* Left: contact details */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {contactInfo.map((info) => {
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric-600/10 text-electric-600 ring-1 ring-electric-600/15 dark:bg-cyan-400/10 dark:text-cyan-300 dark:ring-cyan-400/20">
                    <info.icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                      {info.label}
                    </span>
                    <span className="mt-0.5 block break-words text-sm font-semibold text-navy-900 dark:text-white">
                      {info.value}
                    </span>
                  </span>
                </>
              );

              return info.href ? (
                <a
                  key={info.label}
                  href={info.href}
                  className="card flex items-center gap-4 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-electric-400 hover:shadow-card-hover dark:hover:border-cyan-400/50"
                >
                  {content}
                </a>
              ) : (
                <div key={info.label} className="card flex items-center gap-4 p-4">
                  {content}
                </div>
              );
            })}

            <div className="card p-5">
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Prefer a copy of my CV? Download it instantly — it includes the
                same experience, skills, and education listed on this page.
              </p>
              <DownloadCVButton className="mt-4 w-full px-4 py-3 text-sm" />
            </div>
          </motion.div>

          {/* Right: contact form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card p-6 sm:p-8"
          >
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">
              Send a Message
            </h3>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Submitting opens your default email app with the message pre-filled —
              nothing is stored on a server.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-6 space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    aria-invalid={!!errors.name}
                    className="input-field"
                    {...register("name", {
                      required: "Please enter your name.",
                      minLength: { value: 2, message: "Name is too short." },
                    })}
                  />
                  {errorFor("name")}
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    className="input-field"
                    {...register("email", {
                      required: "Please enter your email.",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address.",
                      },
                    })}
                  />
                  {errorFor("email")}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="What is this about?"
                  aria-invalid={!!errors.subject}
                  className="input-field"
                  {...register("subject", {
                    required: "Please add a subject.",
                    minLength: { value: 3, message: "Subject is too short." },
                  })}
                />
                {errorFor("subject")}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  aria-invalid={!!errors.message}
                  className="input-field resize-y"
                  {...register("message", {
                    required: "Please write a message.",
                    minLength: { value: 10, message: "Message should be at least 10 characters." },
                  })}
                />
                {errorFor("message")}
              </div>

              <button type="submit" className="btn-primary w-full">
                <Send aria-hidden="true" className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className={`fixed bottom-6 left-1/2 z-[90] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-xl border px-4 py-3.5 text-sm font-medium shadow-2xl ${
              toast.type === "success"
                ? "border-emerald-300 bg-white text-emerald-800 dark:border-emerald-500/40 dark:bg-navy-900 dark:text-emerald-300"
                : "border-red-300 bg-white text-red-700 dark:border-red-500/40 dark:bg-navy-900 dark:text-red-300"
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
