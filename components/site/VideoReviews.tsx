"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { videoReviews } from "@/lib/site/content";
import SectionHeading from "./SectionHeading";

export default function VideoReviews() {
  const row = useRef<HTMLDivElement>(null);
  if (videoReviews.length === 0) return null;

  const scroll = (dir: 1 | -1) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: "smooth" });

  const arrow = "hidden size-11 shrink-0 place-items-center rounded-full border border-border bg-white text-navy shadow-sm transition hover:bg-primary hover:text-white md:grid";

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-site">
        <SectionHeading align="center" eyebrow="Video reviews" title="Hear it from our pilgrims" />
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous videos" className={arrow}>
            <ChevronLeft className="size-5" />
          </button>
          <div
            ref={row}
            className="no-scrollbar -mx-4 flex flex-1 snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0"
          >
            {videoReviews.map((v) => (
              <figure key={v.src} className="w-64 shrink-0 snap-start md:w-[17rem]">
                <video
                  src={v.src}
                  poster={v.poster}
                  controls
                  playsInline
                  preload="none"
                  className="aspect-[9/16] w-full rounded-3xl bg-navy object-cover shadow-xl shadow-navy/10"
                />
                <figcaption className="mt-3 text-center">
                  <span className="block text-sm font-semibold text-navy">{v.name}</span>
                  {v.caption && <span className="block text-xs text-muted-foreground">{v.caption}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
          <button type="button" onClick={() => scroll(1)} aria-label="Next videos" className={arrow}>
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
