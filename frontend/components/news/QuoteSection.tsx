"use client";

import { motion } from "framer-motion";

export default function QuoteSection() {
  return (
    <section className="relative py-28">

      <div className="mx-auto max-w-4xl px-6">

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
          }}
          className="rounded-xl border border-neutral-200 bg-stone-100 p-12 shadow-sm"
        >

          <div className="mb-8 h-[2px] w-20 bg-amber-700" />

          <blockquote className="font-serif text-3xl italic leading-relaxed text-neutral-800 md:text-4xl">
            "Journalism is the first rough draft of history.
            We are proud to see our mission reflected in the
            stories of today."
          </blockquote>

          <p className="mt-8 text-sm uppercase tracking-[0.35em] text-amber-700">
            Founding Vision • 1982
          </p>

        </motion.div>

      </div>

    </section>
  );
}