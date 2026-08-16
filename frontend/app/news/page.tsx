import Image from "next/image";
import NewsCarousel from "@/components/news/NewsCarousel";
import QuoteSection from "@/components/news/QuoteSection";

export default function NewsPage() {
  return (
    <main className="relative overflow-hidden bg-background">

      {/* Taj Mahal Background */}
      <div className="absolute inset-0 -z-10">
                <Image
                  src="/taj_mahal.jpeg"
                  alt=""
                  fill
                  priority
                  className="object-cover grayscale"
                />
                <div className="absolute inset-0 bg-slate-900/80" />
      </div>

      <NewsCarousel />


    </main>
  );
}