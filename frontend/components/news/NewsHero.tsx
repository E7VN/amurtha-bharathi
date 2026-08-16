"use client";

import { motion } from "framer-motion";

export default function NewsHero() {
  return (
    <section className="relative overflow-hidden bg-stone-50 py-32">

      {/* Background texture */}

      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "url(https://www.transparenttextures.com/patterns/paper-fibers.png)",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col px-6">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 text-sm uppercase tracking-[0.45em] text-amber-700"
        >
          PRESS • ARCHIVES • MEDIA
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.15,
            duration: 0.6,
          }}
          className="max-w-4xl font-serif text-6xl leading-tight md:text-8xl"
        >
          Every Headline
          <br />
          Preserves
          <span className="italic text-amber-700"> a Story.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.35,
            duration: 0.7,
          }}
          className="mt-10 max-w-2xl text-lg leading-8 text-neutral-600"
        >
          Explore newspaper features, media coverage, and publications
          documenting the Amrutha Bharathi Foundation's work in heritage,
          education, culture, and community service through the years.
        </motion.p>

      </div>
    </section>
  );
}