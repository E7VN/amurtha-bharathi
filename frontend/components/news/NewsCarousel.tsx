"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { newsArticles } from "./data";
import NewsCard from "./NewsCard";
import Link from "next/link";

export default function NewsCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    carouselRef.current.scrollBy({
      left: direction === "right" ? 420 : -420,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative w-full py-15">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">

        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-amber-700">
            Media Presence
          </p>

          <h2 className="mt-3 font-serif text-4xl text-white">
            In The News
          </h2>
        </div>

        <div className="hidden gap-4 md:flex">

          <Link
            href="/news/archive"
            className="
              text-sm
              uppercase
              tracking-[0.25em]

              hover:text-amber-700

              transition
            "
          >
            View All →
          </Link>

          <button
            onClick={() => scroll("left")}
            className="rounded-full border p-3 transition hover:bg-black hover:text-white"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={() => scroll("right")}
            className="rounded-full border p-3 transition hover:bg-black hover:text-white"
          >
            <ChevronRight size={22} />
          </button>

        </div>

      </div>

      <div
        ref={carouselRef}
        className="
          mt-12
          flex
          gap-10
          overflow-x-auto
          px-6
          pb-6
          scroll-smooth
          snap-x
          snap-mandatory
        "
      >
        {newsArticles.map((article) => (
          <div
            key={article.id}
            className="snap-center"
          >
            <NewsCard article={article} />
          </div>
        ))}
      </div>

    </section>
  );
}