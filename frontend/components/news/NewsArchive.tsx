"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { archiveArticles } from "./data";

export default function NewsArchive() {
  const [selectedArticle, setSelectedArticle] = useState<typeof archiveArticles[number] | null>(null);

  return (
    <section className="w-full px-4 py-20 md:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1800px]">
        <div className="mb-10 md:mb-16">
          <p className="text-sm uppercase tracking-[0.35em] text-primary">
            MEDIA PRESENCE
          </p>

          <h1 className="mt-4 font-serif text-5xl text-primary md:text-7xl">
            Complete Archive
          </h1>

          <p className="mt-6 max-w-2xl text-muted-foreground">
            Explore newspaper clippings documenting the Foundation&apos;s work over
            the years. Click any clipping to open the original article.
          </p>
        </div>

        <div className="columns-2 gap-4 md:columns-3 lg:columns-4 xl:columns-5 [column-gap:1rem]">
          {archiveArticles.map((article, index) => (
            <motion.button
              key={article.id}
              type="button"
              onClick={() => setSelectedArticle(article)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04, duration: 0.5 }}
              className="group relative mb-4 inline-block w-full break-inside-avoid overflow-hidden rounded-[1.75rem] border border-neutral-200/80 bg-white text-left shadow-[0_18px_45px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(0,0,0,0.14)] dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div
                className="relative w-full overflow-hidden rounded-[1.75rem] bg-neutral-200 dark:bg-neutral-800"
                style={{ aspectRatio: article.aspectRatio }}
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/0" />

                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-white/70">
                    {article.source}
                  </p>
                  <h3 className="mt-2 text-sm font-medium leading-snug text-white md:text-base">
                    {article.title}
                  </h3>
                </div>

                <div className="absolute right-4 top-4 rounded-full border border-white/30 bg-white/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.28em] text-white backdrop-blur-sm transition duration-500 group-hover:bg-white/20">
                  Open
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
            >
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/50"
                aria-label="Close image"
              >
                <X size={20} />
              </button>

              <div className="relative w-full bg-neutral-950">
                <div className="relative mx-auto aspect-[4/5] w-full max-h-[85vh]">
                  <Image
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    fill
                    priority
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="border-t border-white/10 bg-neutral-950/95 px-5 py-4 md:px-6 md:py-5">
                <p className="text-[10px] uppercase tracking-[0.35em] text-white/60">
                  {selectedArticle.source}
                </p>
                <h3 className="mt-3 text-lg font-medium text-white md:text-2xl">
                  {selectedArticle.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}