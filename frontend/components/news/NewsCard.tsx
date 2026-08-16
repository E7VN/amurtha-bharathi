"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { NewsArticle } from "./data";

interface Props {
  article: NewsArticle;
}

export default function NewsCard({ article }: Props) {
  return (
    <motion.div
      whileHover={{
        y: -12,
        rotate: 0,
        transition: {
          duration: 0.25,
        },
      }}
      className={`group relative flex-shrink-1 w-[256px] md:w-[304px]`}
    >
      <Link
        href={article.image}
        target="_blank"
        rel="noopener noreferrer"
        >
        <div
        className="
            overflow-hidden
            rounded-lg
            border
            border-neutral-200
            dark:border-neutral-800

            bg-white
            dark:bg-slate-900/85

            shadow-lg
            dark:shadow-black/40

            transition-all
            duration-300
        "
        >

          <div className="relative aspect-[3/4] overflow-hidden">

            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
            />

          </div>

          <div className="space-y-3 p-6">

            <h3 className="font-serif text-xl leading-snug transition-colors duration-300 group-hover:text-amber-700">
              {article.title}
            </h3>

            <div className="flex items-center gap-2 pt-2 text-sm font-medium text-amber-700">

              <span>Read Article</span>

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />

            </div>

          </div>

        </div>
      </Link>
    </motion.div>
  );
}