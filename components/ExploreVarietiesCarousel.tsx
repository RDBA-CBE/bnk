"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { packingOptionsById, type Product } from "@/lib/products";
import { filterProductsByMarket, useMarket } from "@/components/MarketContext";

export default function ExploreVarietiesCarousel({
  products,
}: {
  products: Product[];
}) {
  const { market } = useMarket();
  const filteredProducts = filterProductsByMarket(market, products);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || products.length === 0) return;

    let animationFrameId: number;
    const speed = 0.6;

    const tick = () => {
      if (!isPaused && el) {
        el.scrollLeft += speed;
        const halfWidth = el.scrollWidth / 2;
        if (el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, products.length]);

  const scrollByCard = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const offset = direction === "left" ? -360 : 360;
    el.scrollBy({ left: offset, behavior: "smooth" });
  };

  const items = [...filteredProducts, ...filteredProducts];

  return (
    <section className="w-full bg-[#F4F8EF] border-t border-[#E2EBD5] py-16">
      <div className="section-wrap px-[5%] flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <p className="section-label-sec !mb-2">
            More From BNK Foods
          </p>
          <h2 className="section-ti !text-[clamp(1.5rem,2.4vw,2.625rem)] !leading-tight !text-[#111]">
            Explore More Varieties
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCard("left")}
            aria-label="Scroll left"
            className="w-10 h-10 rounded-full bg-white border border-[#C8DFC0] text-[#0C5402] flex items-center justify-center hover:bg-[#0C5402] hover:text-white hover:border-[#0C5402] transition-colors shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard("right")}
            aria-label="Scroll right"
            className="w-10 h-10 rounded-full bg-white border border-[#C8DFC0] text-[#0C5402] flex items-center justify-center hover:bg-[#0C5402] hover:text-white hover:border-[#0C5402] transition-colors shadow-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <Link
            href="/our-products"
            className="inline-flex items-center gap-2 bg-[#0C5402] text-white text-[16px] font-semibold px-5 py-2.5 rounded-full hover:bg-[#094002] transition-colors shadow-sm"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Full-width edge-to-edge carousel */}
      <div className="relative w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 md:w-24 bg-gradient-to-r from-[#F4F8EF] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 md:w-24 bg-gradient-to-l from-[#F4F8EF] to-transparent z-10"
        />

        <div
          ref={trackRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex gap-6 overflow-x-auto px-6 md:px-12 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, idx) => (
            <Link
              key={`${item.id}-${idx}`}
              href={`/our-products/${item.id}`}
              className="group min-w-[260px] sm:min-w-[280px] max-w-[280px] bg-white rounded-xl border border-[#E2EBD5] overflow-hidden hover:border-[#0C5402]/50 hover:shadow-lg transition-all duration-300 flex flex-col shrink-0"
            >
              <div className="h-48 w-full bg-[#F6F8F2] p-3 flex items-center justify-center border-b border-[#EEF4E8]">
                <Image
                  src={
                    packingOptionsById[item.id]?.[
                      packingOptionsById[item.id].length - 1
                    ]?.src ?? item.image
                  }
                  alt={item.name}
                  width={220}
                  height={220}
                  className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-4 flex flex-col flex-1">
                <span className="section-label-sec !mb-1">
                  {item.category}
                </span>
                <h3 className="subpage-h4 text-[#111] group-hover:text-[#0C5402] transition-colors leading-snug mb-1">
                  {item.name}
                </h3>
                <p className="text-xs text-[#666] mb-4">
                  {item.origin} • {item.grain}
                </p>
                <div className="mt-auto pt-3 border-t border-[#F0F4EA] flex items-center justify-between text-[13px] font-semibold text-[#0C5402]">
                  <span>Explore Variety</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
