"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, CalendarRange, Users } from "lucide-react";
import HeroSearch from "./HeroSearch";

const trustPoints = [
  { icon: BadgeCheck, label: "Licensed agency, G.L# 5481" },
  { icon: CalendarRange, label: "Packages built around your dates" },
  { icon: Users, label: "Family and group trips" },
];

export default function HomeHero() {
  return (
    <section className="px-2 pt-2 md:px-3 md:pt-3">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-navy md:rounded-[2.25rem]">
        {/* The still is the video's first frame: it shows while the video loads and for reduced motion. */}
        <Image src="/hero-poster.jpg" alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
        <video
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          tabIndex={-1}
          className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/80 via-navy/65 to-navy/90" aria-hidden />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="container-site flex flex-col items-center pb-10 pt-14 text-center md:pb-14 md:pt-24"
        >
          <h1 className="max-w-3xl text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.25rem]">
            Your Umrah, planned by one team
          </h1>
          <p className="mt-5 max-w-xl text-base text-white/75 md:text-lg">
            Flights, visa, hotels near the Haramain, transport and guided ziaraat, from wherever you travel.
          </p>

          <div className="mt-10 w-full max-w-6xl">
            <HeroSearch />
          </div>

          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {trustPoints.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-xs font-medium text-white/85 ring-1 ring-white/15 backdrop-blur-md"
              >
                <Icon className="size-3.5 text-teal" />
                {label}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
