"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { filterProductsByMarket, useMarket } from "@/components/MarketContext";

const AUTO_SLIDE_INTERVAL = 5000;

const products = [
  {
    id: "thanjavur-ponni",
    tab: "Thanjavur Ponni Raw Rice",
    label: "EVERYDAY FAVOURITE",
    title: "Thanjavur Ponni\nRaw Rice",
    desc: "Mild flavour and soft texture for everyday South Indian meals.",
    tag1: "Grain profile",
    tag2: "Clean & versatile",
    image: "/bkn/home-product-sections/Thanjavur-Ponni-Boiled-Rice.webp",
  },
  {
    id: "white-ponni-boiled",
    tab: "White Ponni Boiled Rice",
    label: "SELECTED VARIETY",
    title: "White Ponni\nBoiled Rice",
    desc: "Soft, fluffy texture ideal for daily consumption and bulk export.",
    tag1: "Grain profile",
    tag2: "Soft & fluffy",
    image: "/bkn/home-product-sections/Thanjavur-Ponni-Raw-Rice.webp",
  },
  {
    id: "sona-masoori",
    tab: "Sona Masoori",
    label: "SELECTED VARIETY",
    title: "Sona Masoori\nRice",
    desc: "Medium-grain aromatic rice loved across South India and globally.",
    tag1: "Grain profile",
    tag2: "Aromatic & light",
    image: "/bkn/home-product-sections/Sona-Masoori-Rice.webp",
  },
  {
    id: "idly-dosa",
    tab: "Idly / Dosa Rice",
    label: "SELECTED VARIETY",
    title: "Idly / Dosa\nRice",
    desc: "High-starch short grain specially suited for traditional batter preparation.",
    tag1: "Grain profile",
    tag2: "High starch",
    image: "/bkn/home-product-sections/Idly-Dosa-Rice.webp",
  },
  {
    id: "jeerakasala",
    tab: "Jeerakasala",
    label: "SELECTED VARIETY",
    title: "Jeerakasala\nRice",
    desc: "Small aromatic grains prized in Kerala cuisine and biriyani preparations.",
    tag1: "Grain profile",
    tag2: "Aromatic & premium",
    image: "/bkn/home-product-sections/Jeerakasala-Rice.webp",
  },
  {
    id: "palakkadan-matta",
    tab: "Palakkadan Matta",
    label: "SELECTED VARIETY",
    title: "Palakkadan\nMatta Rice",
    desc: "Nutrient-rich red rice with a firm bite, popular for health-conscious buyers.",
    tag1: "Grain profile",
    tag2: "Nutritious & firm",
    image: "/bkn/home-product-sections/Palakkadan-Matta%20-Rice.webp",
  },
  {
    id: "vadi-matta",
    tab: "Vadi Matta",
    label: "SELECTED VARIETY",
    title: "Vadi Matta\nRice",
    desc: "Traditional Kerala parboiled rice with robust flavour and high fibre content.",
    tag1: "Grain profile",
    tag2: "Robust & fibrous",
    image: "/bkn/home-product-sections/Vadi-Matta-Rice.webp",
  },
];

export default function ProductRange() {
  const { market } = useMarket();
  const marketProducts = useMemo(
    () => filterProductsByMarket(market, products),
    [market],
  );
  const [active, setActive] = useState(products[0].id);

  const current = marketProducts.find((p) => p.id === active) ?? marketProducts[0];
  const currentIndex = marketProducts.findIndex((p) => p.id === current.id);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const nextIndex = (currentIndex + 1) % marketProducts.length;
      setActive(marketProducts[nextIndex].id);
    }, AUTO_SLIDE_INTERVAL);

    return () => window.clearTimeout(timeoutId);
  }, [currentIndex, marketProducts]);

  return (
    <section className="w-full !pt-10 sm:!pt-14 lg:!pt-[70px] !pb-10 product-range-section section-pad">
      <div className="section-wid">
        <h3 className="section-label !mb-5 sm:!mb-8">OUR RICE VARIETIES</h3>

        {/* Header */}
        <div className="mb-6 grid gap-3 sm:grid-cols-2 sm:items-end lg:mb-8">
          <h2 className="section-ti">
            Discover the diversity of
            <br />
            <span className="text-green">Indian rice.</span>
          </h2>
          <p className="max-w-[420px] text-sm leading-6 text-[#222] sm:justify-self-end">
            Versatile range crafted to meet diverse culinary needs and customer
            preferences.
          </p>
        </div>

        {/* Card + tabs wrapper */}
        <div className="overflow-hidden">
          {/* Two-column card */}
          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr]">
            {/* LEFT — product image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-[#edf6e8] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
              <Image
                src="/bkn/home-product-sections/product-section-bg.webp"
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 1279px) 100vw, 60vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 z-20 rounded-full border border-[#0F4D25]/25 bg-white/90 px-3 py-1 text-[12px] font-medium text-[#0F2013]">
                {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(marketProducts.length).padStart(2, "0")}
              </span>

              <Image
                key={current.id}
                src={current.image}
                alt={current.title.replace("\n", " ")}
                fill
                className="z-10 object-contain p-3 sm:p-5 lg:p-8"
                sizes="(max-width: 1023px) 92vw, (max-width: 1350px) 56vw, 60vw"
              />
            </div>

            {/* RIGHT — product details */}
            <div className="flex flex-col justify-between bg-[#FAF7EA] px-4 py-6 sm:px-7 sm:py-8 lg:px-8 lg:py-9 xl:px-10 xl:py-10 2xl:px-12 2xl:py-12">
              <div className="flex flex-col gap-3">
                <h3 className="section-label-sec">
                  {current.label}
                </h3>

                <h2 className="section-ti !text-[clamp(1.5rem,2.4vw,2.625rem)] !leading-tight !text-[#0F2013]">
                  {current.title}
                </h2>

                <p className="text-[15px] leading-7 text-[#222] sm:text-base xl:text-lg">
                  {current.desc}
                </p>

                <Link
                  href="/our-products"
                  className="btn-primary mt-1 inline-flex w-fit items-center gap-2 !px-4 !py-3 !text-[15px] !font-semibold transition-colors hover:!bg-[#568D00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4D25] sm:!text-base"
                >
                  Explore now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Bottom tags */}
              <div className="mt-5 flex w-full flex-wrap gap-x-6 gap-y-2 border-t border-[#D3D2C0] pt-5">
                <span className="text-sm !font-[500] text-green sm:text-base">
                  {current.tag1}
                </span>

                <span className="text-sm !font-[500] text-green sm:text-base">
                  {current.tag2}
                </span>
              </div>
            </div>
          </div>

          {/* Tab strip */}
          <div className="mt-4 flex w-full justify-start gap-1 overflow-x-auto border-b border-[#D3D2C0] no-scrollbar touch-pan-x sm:mt-5 sm:gap-2 lg:justify-between">
            {marketProducts.map((p) => (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                aria-pressed={active === p.id}
                className={`shrink-0 whitespace-nowrap border-t-[3px] px-3 py-4 text-sm transition-colors [font-family:'Manrope',sans-serif] sm:px-4 sm:py-5 sm:text-base xl:px-5 xl:text-lg ${
                  active === p.id
                    ? "border-[#0F4D25] bg-[#F7FCDA] font-semibold text-[#0F4D25]"
                    : "border-transparent bg-white font-normal text-black"
                }`}
              >
                {p.tab}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
