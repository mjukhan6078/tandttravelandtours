"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote, Star, X } from "lucide-react";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  GOOGLE_WRITE_REVIEW_URL,
  testimonials,
} from "@/lib/site/content";
import SectionHeading from "./SectionHeading";
import { cn } from "@/lib/utils";

export default function HomeTestimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [viewing, setViewing] = useState<string | null>(null);
  const count = testimonials.length;

  useEffect(() => {
    if (paused || viewing) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 5000);
    return () => clearInterval(t);
  }, [paused, viewing, count]);

  useEffect(() => {
    if (!viewing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setViewing(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewing]);

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + count) % count);
  const current = testimonials[index];

  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="container-site">
        <SectionHeading align="center" eyebrow="Google reviews" title="What our pilgrims say" />

        <div className="mx-auto -mt-4 mb-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm">
          <span className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-navy">{GOOGLE_RATING}</span>
            <span className="flex gap-0.5 text-gold" aria-label={`${GOOGLE_RATING} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </span>
            <span className="text-muted-foreground">{GOOGLE_REVIEW_COUNT} reviews on Google</span>
          </span>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            See all reviews
          </a>
          <a
            href={GOOGLE_WRITE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-primary px-4 py-2 font-semibold text-white transition hover:bg-navy"
          >
            Write a review
          </a>
        </div>

        <div
          className="relative mx-auto max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white px-6 py-12 text-center shadow-xl shadow-navy/5 md:px-14">
            <Quote className="absolute left-6 top-6 size-14 text-secondary" aria-hidden />
            <div className="flex justify-center gap-1 text-gold" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <div className="relative min-h-[20rem] sm:min-h-[17rem] md:min-h-[15rem]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="mt-6"
                >
                  <p className="text-lg font-medium leading-relaxed text-navy md:text-xl">
                    “{current.text}”
                  </p>
                  {current.photos && (
                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      {current.photos.map((src, i) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setViewing(src)}
                          aria-label={`View photo ${i + 1} from ${current.author}`}
                          className="relative size-16 overflow-hidden rounded-xl ring-1 ring-border transition hover:scale-105 hover:ring-primary"
                        >
                          <Image src={src} alt="" fill sizes="64px" className="object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                  <footer className="mt-5 flex items-center justify-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-primary to-brand-cyan text-sm font-bold text-white">
                      {current.author.charAt(0)}
                    </span>
                    <span className="text-left">
                      <cite className="block text-sm font-semibold not-italic text-foreground">{current.author}</cite>
                      <span className="block text-xs text-muted-foreground">Google review</span>
                    </span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              className="grid size-10 place-items-center rounded-full border border-border bg-white text-navy transition hover:bg-primary hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.author}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === index}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === index ? "w-8 bg-cta" : "w-2 bg-border hover:bg-muted-foreground/40"
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              className="grid size-10 place-items-center rounded-full border border-border bg-white text-navy transition hover:bg-primary hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
      {viewing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Review photo"
          onClick={() => setViewing(null)}
          className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4 animate-in fade-in"
        >
          <button
            type="button"
            onClick={() => setViewing(null)}
            aria-label="Close photo"
            autoFocus
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="size-6" />
          </button>
          <div className="relative h-[85vh] w-full max-w-5xl">
            <Image src={viewing} alt="Photo posted with the Google review" fill sizes="100vw" className="object-contain" />
          </div>
        </div>
      )}
    </section>
  );
}
