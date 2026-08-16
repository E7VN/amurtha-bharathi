import Image from "next/image";
import NewsArchive from "@/components/news/NewsArchive";

export default function ArchivePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">

      {/* Background Image */}
      <div className="absolute inset-0 -z-10">

        <Image
          src="/taj_mahal.jpg"
          alt=""
          fill
          priority
          className="
            object-cover
            grayscale
            opacity-10

            dark:opacity-20
            dark:brightness-50
          "
        />

        {/* Soft overlay */}

        <div
          className="
            absolute
            inset-0

            bg-background/90

            dark:bg-background/80
          "
        />

      </div>

      <NewsArchive />

    </main>
  );
}