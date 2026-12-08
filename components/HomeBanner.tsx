"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { useMarket } from "@/components/MarketContext";

const bags = [
  { src: "/bkn/pack-1.png", alt: "BNK Basmati Rice", accent: "#D4230A" },
  { src: "/bkn/pack-2.png", alt: "BNK Non-Basmati Rice", accent: "#2A7A2A" },
  { src: "/bkn/pack-3.png", alt: "BNK Parboiled Rice", accent: "#1A55A0" },
  { src: "/bkn/pack-4.png", alt: "BNK Sona Masoori Rice", accent: "#D4A800" },
];

function BagCard({ src, alt }: { src: string; alt: string; accent?: string }) {
  return (
    <div className="relative shrink-0 rounded-md overflow-hidden transition-transform duration-200 hover:-translate-y-1 w-[72px] h-[92px] min-[380px]:w-[78px] min-[380px]:h-[100px] min-[430px]:w-[88px] min-[430px]:h-[112px] sm:w-[110px] sm:h-[140px] md:w-[125px] md:h-[158px] lg:w-[105px] lg:h-[134px] xl:w-[135px] xl:h-[170px]">
      <img src={src} alt={alt} className="drop-shadow-md w-full h-full object-contain object-center" />
    </div>
  );
}

const slides = [
  {
    eyebrow: "A legacy of quality since 1984",
    headline: "Bringing the best of Indian\nrice to the world.",
    body: "From everyday favourites to regional specialities, discover rice varieties for diverse cooking traditions, customer preferences, and market needs.",
  },
  {
    eyebrow: "Thanjavur Ponni Raw Rice",
    headline: "Everyday Softness.\nTrusted Comfort.",
    body: "Naturally soft, non-sticky rice with a reliable texture for familiar everyday meals and cherished family recipes.",
  },
  {
    eyebrow: "Palakkadan Matta Rice",
    headline: "Wholesome Grain.\nAuthentic Character.",
    body: "Full-bodied traditional rice with a distinctive texture and satisfying everyday taste.",
  },
  {
    eyebrow: "Sona Masoori Rice",
    headline: "Light Texture.\nEffortless Meals.",
    body: "Soft, light, and versatile, Sona Masoori rice is ideal for everyday meals, steamed rice, flavourful pulao, and more.",
  },
  {
    eyebrow: "Parboiled Rice",
    headline: "Steady Grain.\nEveryday Confidence.",
    body: "Firm, well-defined grains with dependable cooking performance for satisfying everyday meals.",
  },
  {
    eyebrow: "Jeerakasala Rice",
    headline: "Aromatic Character.\nDistinctive Taste.",
    body: "With its delicate grains and distinctive aroma, Jeerakasala rice brings the character of traditional Malabar biryani to festive gatherings, special occasions, and memorable meals.",
  },
  // {
  //   bg: "/bkn/slider/banner-01.webp",
  //   eyebrow: "Palakkadan Matta Rice",
  //   headline: "Celebrate the flavours of Kerala",
  //   body: "Celebrated for its characteristic reddish-brown colour and robust flavour, BNK Foods Palakkadan Matta Rice brings authentic regional character to everyday meals and traditional feasts.",
  // },
  // {
  //   bg: "/bkn/slider/banner-02.webp",
  //   eyebrow: "Vadi Matta Rice",
  //   headline: "Traditional goodness in every grain",
  //   body: "With its characteristic colour and traditional appeal, BNK Foods Vadi Matta Rice is a satisfying choice for hearty meals, rich curries and the authentic flavours of regional cuisine.",
  // },
];

const INTERVAL = 5000;

export default function HomeBanner() {
  const { market } = useMarket();
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lockRef = useRef(false);
  const pauseRef = useRef(false);
  const slideCount = market === "gcc" ? slides.length : 5;
  const slideIndex = current % slideCount;

  const goTo = useCallback((idx: number) => {
    if (lockRef.current || idx === slideIndex) return;
    lockRef.current = true;
    setVisible(false);
    setTimeout(() => {
      setCurrent(idx);
      setVisible(true);
      lockRef.current = false;
    }, 350);
  }, [slideIndex]);

  const next = useCallback(
    () => goTo((slideIndex + 1) % slideCount),
    [goTo, slideCount, slideIndex],
  );
  const prev = useCallback(
    () => goTo((slideIndex - 1 + slideCount) % slideCount),
    [goTo, slideCount, slideIndex],
  );

  const handleManual = useCallback((fn: () => void) => {
    pauseRef.current = true;
    fn();
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { pauseRef.current = false; }, 8000);
  }, []);

  useEffect(() => {
    if (pauseRef.current) return;
    timerRef.current = setTimeout(next, INTERVAL);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [next]);

  const slide = slides[slideIndex];
  const slideBackground = `/bkn/slider/${market}/banner-${slideIndex + 1}.webp`;
  const mobileSlideBackground = `/bkn/slider/${market}/mob/banner-${slideIndex + 1}.webp`;

  return (
    <section className="relative w-full bg-llgreen min-[769px]:h-[calc(100dvh-80px)] lg:h-[calc(100dvh-116px)]">
      {/* Original subtle warm texture overlay — unchanged */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      
      />

      <picture className="pointer-events-none relative z-0 block aspect-[4/3] w-full overflow-hidden min-[769px]:absolute min-[769px]:inset-0 min-[769px]:aspect-auto min-[769px]:h-full">
        <source media="(max-width: 768px)" srcSet={mobileSlideBackground} />
        <Image
          src={slideBackground}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-bottom min-[769px]:object-left min-[1280px]:object-center"
        />
      </picture>

      <div className="section-wid relative z-10 flex flex-col xl:flex-row min-h-0 min-[769px]:h-full">

        {/* ══════════════════════════════════════
            LEFT — text + CTAs + bags  (original structure)
        ══════════════════════════════════════ */}
        <div className="flex flex-col items-start md:items-center xl:items-start gap-3 sm:gap-5 w-full xl:w-1/2 pt-6 pb-8 sm:pt-12 sm:pb-16 min-[769px]:py-10 xl:py-14 shrink-0 xl:self-center">

          {/* Slide text — fades on change */}
          <div
            className="flex flex-col items-start md:items-center xl:items-start gap-3 sm:gap-5 w-full"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(12px)",
              transition: "opacity 0.35s ease, transform 0.35s ease",
            }}
          >
            {/* Eyebrow */}
            <p
              className={`mt-2 text-[20px] font-medium tracking-wide text-[#0F4D25] sm:mt-4 xl:text-[22px] ${
                slideIndex === 0
                  ? ""
                  : "inline-flex items-center rounded-full border border-[#0F4D25]/50 px-4 py-2"
              }`}
            >
              {slide.eyebrow}
            </p>

            {/* Headline */}
            <h1
              aria-label={
                slideIndex === 0
                  ? "Bringing the best of Indian rice to the world."
                  : undefined
              }
              className="banner-title -mt-1 whitespace-pre-line text-[#111] max-[480px]:!text-[26px] max-[360px]:!text-[24px] sm:-mt-2"
              style={{ wordSpacing: "-0.1em" }}
            >
              {slideIndex === 0 ? (
                <>
                  <span>Bringing the best of Indian</span>
                  <br />
                  <span>r</span>
                  <Image
                    src="/bkn/banner-rice.png"
                    alt=""
                    aria-hidden="true"
                    width={135}
                    height={218}
                    loading="eager"
                    sizes="(max-width: 360px) 13px, (max-width: 480px) 15px, (max-width: 768px) 17px, (max-width: 1024px) 20px, (max-width: 1280px) 24px, (max-width: 1440px) 26px, 28px"
                    className="banner-rice-icon"
                  />
                  <span>ce to the world.</span>
                </>
              ) : (
                slide.headline
              )}
            </h1>

            {/* Body copy */}
            <p className="max-w-[660px] text-start text-[18px] leading-[1.5] text-[#111] xl:text-[22px] md:text-center xl:text-start">
              {slide.body}
            </p>

            {/* CTA buttons */}
            <div className="mt-1 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              {slideIndex === 0 ? (
                <>
                  <Link
                    href="/our-products"
                    className="btn-red inline-flex w-full items-center justify-center gap-2 !bg-[#D92128] !px-6 !py-3 text-center !text-[16px] !font-semibold !text-white transition-colors hover:!bg-[#B91C22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92128] sm:w-auto sm:!px-5 sm:!text-[18px] lg:!text-[18px] xl:!px-[30px] 2xl:!text-[20px]"
                  >
                    Explore Our Products
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                  <Link
                    href="/contact"
                    className="btn-red-outline inline-flex w-full items-center justify-center gap-2 !border-[#C5C4C4] !bg-white !px-6 !py-2.5 text-center !text-[16px] !font-semibold !text-[#111] transition-colors hover:!bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92128] sm:w-auto sm:!px-5 sm:!text-[18px] xl:!px-[30px] xl:!text-[20px]"
                  >
                    Bulk Order Enquiry
                  </Link>
                </>
              ) : (
                <Link
                  href="/our-products"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md !bg-[#0C5402] px-6 text-center !text-[16px] font-semibold !text-white transition-colors hover:!bg-[#094201] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C5402] sm:w-auto sm:!text-[18px] 2xl:!text-[20px]"
                >
                  Explore Now
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              )}
            </div>

            {/* Product bag row — only on the first slide */}
            {slideIndex === 0 && (
              <div className="flex justify-center xl:justify-start items-end gap-1.5 min-[380px]:gap-2 sm:gap-3 xl:gap-[10px] mt-4 sm:mt-6 overflow-x-auto sm:overflow-visible pb-1 no-scrollbar max-w-full">
                {bags.map((bag, i) => (
                  <BagCard key={i} {...bag} />
                ))}
              </div>
            )}
          </div>

        </div>

        {/* ══════════════════════════════════════
            RIGHT — India map illustration — UNCHANGED
        ══════════════════════════════════════ */}
        {/* <div className="w-full xl:w-7/12 relative flex-1 self-stretch flex items-center justify-center xl:justify-end my-4 sm:my-6 xl:my-0 min-h-[260px] sm:min-h-[380px] md:min-h-[500px] xl:min-h-[420px]">
          <Image
            src="/bkn/banner-img.png"
            alt="Floating India rice-field map with farmers, tractor, airplane and shipping port"
            width={900}
            height={820}
            priority
            className="w-full h-auto max-h-[300px] sm:max-h-[420px] md:max-h-[560px] xl:max-h-none xl:h-full object-contain object-center xl:object-right relative xl:absolute right-0 xl:-right-10 2xl:-right-20 scale-100 xl:scale-[1.05] 2xl:scale-[1.12]"
          />
        </div> */}

      </div>

      {/* Single bottom-center slide navigation */}
      <div className="relative z-20 mx-auto flex w-fit items-center gap-3 py-4 min-[769px]:absolute min-[769px]:bottom-5 min-[769px]:left-1/2 min-[769px]:-translate-x-1/2 min-[769px]:py-0">
        <button
          onClick={() => handleManual(prev)}
          aria-label="Previous slide"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0C5402] text-[#0C5402] transition-colors hover:bg-[#0C5402] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C5402]"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {slides.slice(0, slideCount).map((_, i) => (
          <button
            key={i}
            onClick={() => handleManual(() => goTo(i))}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={slideIndex === i ? "true" : undefined}
            className="rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C5402]"
            style={{
              width: slideIndex === i ? "24px" : "8px",
              height: "8px",
              backgroundColor: slideIndex === i ? "#0C5402" : "#B0C8A8",
            }}
          />
        ))}

        <button
          onClick={() => handleManual(next)}
          aria-label="Next slide"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0C5402] text-[#0C5402] transition-colors hover:bg-[#0C5402] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C5402]"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </section>
  );
}
