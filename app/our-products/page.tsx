"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import AnimateIn from "@/components/AnimateIn";
import {
  filterProductsByMarket,
  useMarket,
} from "@/components/MarketContext";
import {
  products,
  productExtraDetails,
  defaultPackSizes,
  defaultPackaging,
} from "@/lib/products";

const slides = [
  { id: "thanjavur-ponni", name: "Thanjavur Ponni Raw Rice", category: "Raw Rice", img: "/bkn/subpage/b3.webp" },
  { id: "white-ponni-boiled", name: "Thanjavur White Ponni Boiled Rice", category: "Boiled Rice", img: "/bkn/subpage/b4.webp" },
  { id: "sona-masoori", name: "Sona Masoori Rice", category: "Raw Rice", img: "/bkn/subpage/b5.webp" },
  { id: "idly-dosa", name: "Idly / Dosa Rice", category: "Specialty Rice", img: "/bkn/subpage/b6.webp" },
  { id: "jeerakasala", name: "Jeerakasala Rice", category: "Aromatic Rice", img: "/bkn/subpage/b7.webp" },
  { id: "palakkadan-matta", name: "Palakkadan Matta Rice", category: "Red Rice", img: "/bkn/subpage/b8.webp" },
  { id: "vadi-matta", name: "Vadi Matta Rice", category: "Parboiled Rice", img: "/bkn/subpage/b3.webp" },
  { id: "long-grain-parboiled", name: "Long Grain Par Boiled Rice", category: "Parboiled Rice", img: "/bkn/subpage/b4.webp" },
  { id: "indian-long-grain-basmati", name: "Indian Long Grain Basmati Rice", category: "Basmati Rice", img: "/bkn/subpage/b7.webp" },
  { id: "sona-masoori-gulf", name: "Sona Masoori Rice (Gulf)", category: "Raw Rice", img: "/bkn/subpage/b5.webp" },
  { id: "sona-masoori-parboiled-gulf", name: "Sona Masoori Par Boiled Rice (Gulf)", category: "Parboiled Rice", img: "/bkn/subpage/b4.webp" },
  { id: "sona-masoori-raw", name: "Sona Masoori Raw Rice", category: "Raw Rice", img: "/bkn/subpage/b5.webp" },
  { id: "us-style-parboiled", name: "US Style Parboiled Rice", category: "Parboiled Rice", img: "/bkn/subpage/b4.webp" },
  { id: "long-grain-raw", name: "Long Grain Raw Rice", category: "Raw Rice", img: "/bkn/subpage/b3.webp" },
  { id: "swarna-raw", name: "Swarna Raw Rice", category: "Raw Rice", img: "/bkn/subpage/b3.webp" },
];

function HeroSlider() {
  const { market } = useMarket();
  const marketSlides = useMemo(
    () => filterProductsByMarket(market, slides),
    [market],
  );
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeIndex = active % marketSlides.length;

  const goTo = useCallback((idx: number) => {
    if (idx === activeIndex) return;
    setActive(idx);
  }, [activeIndex]);

  useEffect(() => {
    timerRef.current = setTimeout(
      () => goTo((activeIndex + 1) % marketSlides.length),
      3200,
    );
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [activeIndex, goTo, marketSlides.length]);

  return (
    <div className="relative xl:flex-1 w-full xl:w-auto">
      {/* Outer decorative border */}
      <div className="absolute -inset-3 rounded-2xl opacity-20 pointer-events-none"
        style={{ border: "1px solid #CFEF54" }} />

      {/* Slide frame */}
      <div className="relative rounded-2xl overflow-hidden" style={{ height: "clamp(260px,36vw,480px)" }}>

        {/* Slides — crossfade */}
        {marketSlides.map((s, i) => (
          <div key={s.id} className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === activeIndex ? 1 : 0, zIndex: i === activeIndex ? 2 : 1 }}>
            <img src={s.img} alt={s.name} className="w-full h-full object-cover" />
          </div>
        ))}

        {/* Overlays */}
        <div className="absolute inset-0 z-10"
          style={{ background: "linear-gradient(to top, rgba(15,32,19,0.82) 0%, rgba(15,32,19,0.15) 55%, transparent 100%)" }} />
        {/* Top badge */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest"
          style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-[#0C5402] inline-block" />
          Non-Basmati Exporter
        </div>

        {/* Bottom: slide info + dots */}
        <div className="absolute bottom-0 left-0 right-0 z-20 px-5 pb-5 flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-bold uppercase tracking-widest"
              style={{ color: "#CFEF54" }}>
              {marketSlides[activeIndex].category}
            </span>
            <p className="text-white text-[18px] sm:text-[20px] font-semibold leading-snug">
              {marketSlides[activeIndex].name}
            </p>
          </div>
          {/* Dot indicators */}
          <div className="flex gap-2 shrink-0 pb-1">
            {marketSlides.map((_, i) => (
              <button key={i} onClick={() => goTo(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === activeIndex ? "24px" : "8px",
                  height: "8px",
                  backgroundColor: i === activeIndex ? "#CFEF54" : "rgba(255,255,255,0.35)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] z-20 bg-white/10">
          <div key={active} className="h-full bg-[#CFEF54] origin-left"
            style={{ animation: "heroProgress 3.2s linear forwards" }} />
        </div>
      </div>
    </div>
  );
}

/* ─── Animated counter for the product index ─── */
function ProductExplorer() {
  const { market } = useMarket();
  const marketProducts = useMemo(
    () => filterProductsByMarket(market, products),
    [market],
  );

  return (
    <div className="flex flex-col gap-8">
      {/* Product-Focused Horizontal Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {marketProducts.map((p) => (
          <Link
            key={p.id}
            href={`/our-products/${p.id}`}
            className="group bg-white rounded-2xl border border-[#E2EBD5] overflow-hidden hover:border-[#0C5402]/50 hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row"
          >
            <div className="sm:w-48 md:w-52 shrink-0 bg-[#F4F8EF] p-5 relative flex items-center justify-center border-b sm:border-b-0 sm:border-r border-[#E2EBD5]">
              <span className="absolute top-3 left-3 text-[11px] font-bold text-[#0C5402] bg-white px-2.5 py-0.5 rounded-full border border-[#C8DFC0]">
                BNK-{p.code}
              </span>
              <Image
                src={p.image}
                alt={p.name}
                width={180}
                height={180}
                className="object-contain h-40 w-auto group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="p-6 flex flex-col flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                  style={{ backgroundColor: p.tagBg, color: p.tagColor }}
                >
                  {p.tag}
                </span>
                <span className="text-[11px] font-semibold text-[#0C5402] uppercase tracking-wider">
                  {p.category}
                </span>
              </div>

              <h3 className="subpage-h4 text-[#111] group-hover:text-[#0C5402] transition-colors mb-1">
                {p.name}
              </h3>
              <p className="text-xs text-[#666] mb-3">
                {p.origin} • {p.grain}
              </p>
              <p className="subpage-card-description text-[#444] line-clamp-2 mb-4">
                {p.intro}
              </p>

              <div className="mt-auto pt-3 border-t border-[#F0F4EA] flex items-center justify-between text-sm font-semibold text-[#0C5402]">
                <span>View Product Details</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function ProductInfoPills({ productId }: { productId: string }) {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const details = productExtraDetails[productId] ?? {
    packSizes: defaultPackSizes,
    packaging: defaultPackaging,
  };

  return (
    <div className="pt-4 border-t border-[#F0F0E8] mt-auto">
      <div className="flex flex-wrap gap-3">
        {["Available Pack Sizes", "Nutritional Information", "Packaging"].map((info) => {
          const isOpen = activeTab === info;
          return (
            <button
              key={info}
              type="button"
              onClick={() => setActiveTab(isOpen ? null : info)}
              className={`flex items-center gap-1.5 text-[14px] font-semibold border rounded-full px-4 py-2 transition-colors ${isOpen
                ? "bg-[#0C5402] text-white border-[#0C5402]"
                : "text-[#0C5402] border-[#C8DFC0] hover:bg-[#F0F7E8]"
                }`}
            >
              {info}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          );
        })}
      </div>

      {activeTab === "Available Pack Sizes" && (
        <div className="mt-4 p-4 rounded-xl bg-[#F7FAF4] border border-[#E2EED8]">
          <p className="text-[13px] font-semibold text-[#0C5402] mb-2">Available Pack Sizes</p>
          <div className="flex flex-wrap gap-2">
            {details.packSizes.map((size) => (
              <span key={size} className="px-3 py-1 rounded-full bg-white border border-[#C8DFC0] text-[13px] font-medium text-[#111]">
                {size}
              </span>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Packaging" && (
        <div className="mt-4 p-4 rounded-xl bg-[#F7FAF4] border border-[#E2EED8]">
          <p className="text-[13px] font-semibold text-[#0C5402] mb-1">Packaging</p>
          <p className="text-[14px] text-[#333]">{details.packaging}</p>
        </div>
      )}

      {activeTab === "Nutritional Information" && (
        <div className="mt-4 p-4 rounded-xl bg-[#F7FAF4] border border-[#E2EED8]">
          <p className="text-[13px] font-semibold text-[#0C5402] mb-2">Nutritional Information</p>
          {details.nutrition ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-[#D8E8CC] text-[#0C5402]">
                    <th className="py-1.5 pr-4 font-semibold">Nutrient</th>
                    <th className="py-1.5 pr-4 font-semibold">Value</th>
                    <th className="py-1.5 font-semibold">%</th>
                  </tr>
                </thead>
                <tbody>
                  {details.nutrition.map((row) => (
                    <tr key={row.nutrient} className="border-b border-[#ECF3E6] last:border-0">
                      <td className="py-1.5 pr-4 text-[#222]">{row.nutrient}</td>
                      <td className="py-1.5 pr-4 text-[#222]">{row.value}</td>
                      <td className="py-1.5 text-[#555]">{row.percent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-[14px] text-[#555]">Nutritional information for this variety will be updated soon.</p>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Packaging Section with scroll-triggered fill bars ─── */
function PackagingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const packs = [
    { size: "2 kg", type: "Consumer Retail", fill: 18 },
    { size: "5 kg", type: "Retail / Family", fill: 30 },
    { size: "10 kg", type: "Retail / Wholesale", fill: 45 },
    { size: "18 kg", type: "Wholesale", fill: 65 },
    { size: "20 kg", type: "Bulk Export", fill: 80 },
    { size: "26 kg", type: "Bulk Export", fill: 100 },
  ];

  return (
    <section className="w-full bg-[#0F2013] section-pad overflow-hidden relative darkbg-g">
      {/* Dot grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

      <div ref={sectionRef} className="section-wid relative z-10">

        {/* Header */}
        <AnimateIn direction="up">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10">
            <div className="flex flex-col gap-3">
              <p className="section-label-sec !text-[#CFEF54]">Packaging</p>
              <h2 className="section-ti !text-white">
                Packed for Every<br />
                <span style={{ color: "#CFEF54" }}>Market Need</span>
              </h2>
            </div>
            <p className="subpage-body text-white/85 max-w-md leading-relaxed xl:text-right">
              From retail-ready consumer packs to bulk export bags — flexible solutions for every market and buyer requirement.
            </p>
          </div>
        </AnimateIn>

        {/* Pack size cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-10">
          {packs.map((pkg, i) => (
            <AnimateIn key={pkg.size} direction="up" delay={i * 80}>
              <div className="group relative flex flex-col justify-between rounded-2xl p-5 overflow-hidden h-full min-h-[120px]"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                {/* Fill background — animates height on trigger */}
                <div
                  className="absolute bottom-0 left-0 right-0 rounded-b-2xl"
                  style={{
                    height: triggered ? `${pkg.fill}%` : "0%",
                    background: "rgba(207,239,84,0.08)",
                    transition: `height 1s ease ${i * 120}ms`,
                  }}
                />

                <div className="relative z-10 flex flex-col gap-3">
                  <span className="text-[34px] font-bold leading-none" style={{ color: "#CFEF54" }}>
                    {pkg.size}
                  </span>
                  <span className="text-[13px] font-semibold text-white/60 uppercase tracking-wide">
                    {pkg.type}
                  </span>
                  {/* Progress bar */}
                  <div className="mt-3 h-[3px] rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#CFEF54]"
                      style={{
                        width: triggered ? `${pkg.fill}%` : "0%",
                        transition: `width 1s ease ${i * 120}ms`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Bottom row: pack images + materials */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-8">
          <AnimateIn direction="left">
            <div className="grid grid-cols-4 gap-4">
              {[
                "/bkn/products/Packing/all/thanjavur-ponni-boiled-rice.webp",
                "/bkn/products/Packing/all/sona-masoori-rice.webp",
                "/bkn/products/Packing/all/jeerakasala-rice.webp",
                "/bkn/products/Packing/all/palakkdan-matta-rice.webp",
              ].map((src, i) => (
                <div key={i}
                  className="rounded-xl flex items-center justify-center aspect-square overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  <img src={src} alt={`BNK rice pack ${i + 1}`} className="w-full h-full object-contain p-3" />
                </div>
              ))}
            </div>
          </AnimateIn>

          <AnimateIn direction="right">
            <div className="rounded-2xl p-6 flex flex-col gap-4 h-full"
              style={{ background: "rgba(207,239,84,0.08)", border: "1px solid rgba(207,239,84,0.2)" }}
            >
              <h4 className="subpage-h4 !text-white">Packaging Materials</h4>
              <div className="grid grid-cols-1 gap-y-2.5">
                {["PP Woven Bags", "BOPP Laminated Bags", "Non-Woven Bags", "Jute Bags", "Custom Material on Request"].map((mat) => (
                  <div key={mat} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: "#CFEF54" }} />
                    <span className="text-[15px] text-white/90">{mat}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn-primary mt-auto !bg-[#CFEF54] !text-[#0C5402] !text-[15px] !font-bold !px-4 !py-2.5 hover:opacity-90">
                Enquire About Packaging
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

/* ─── Page ─── */
export default function OurProductsPage() {
  const { market } = useMarket();
  const marketProducts = useMemo(
    () => filterProductsByMarket(market, products),
    [market],
  );
  const marketProductCount = marketProducts.length;
  const marketCategoryCount = new Set(
    marketProducts.map((product) => product.category),
  ).size;

  return (
    <main className="subpage">

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section className="subpage-hero relative w-full overflow-hidden" style={{ backgroundColor: "#F1FFF1", minHeight: "clamp(480px,54vw,700px)" }}>

        {/* Dot-grid texture */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: "radial-gradient(circle, #0F4D25 1px, transparent 1px)", backgroundSize: "22px 22px" }} />

        {/* Radial glow top-right */}
        <div aria-hidden className="pointer-events-none absolute -top-32 -right-32 w-[560px] h-[560px] rounded-full opacity-[0.10]"
          style={{ background: "radial-gradient(circle, #0F4D25 0%, transparent 65%)" }} />

        <div className="section-wid relative z-10 flex flex-col xl:flex-row items-center gap-10 xl:gap-0"
          style={{ paddingTop: "clamp(3rem,6vw,5.5rem)", paddingBottom: "clamp(3rem,6vw,5.5rem)" }}>

          {/* ── LEFT: text ── */}
          <div className="flex flex-col gap-5 xl:w-[52%] xl:pr-16 shrink-0">

            {/* Breadcrumb */}
            <div className="hero-breadcrumb flex items-center gap-2 text-[#4A544A] text-[14px] font-medium">
              <Link href="/" className="hover:text-[#0F4D25] transition-colors">Home</Link>
              <span>/</span>
              <span style={{ color: "#0F4D25" }}>Our Products</span>
            </div>

            {/* Label pill */}
            <span className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "rgba(15,77,37,0.08)", color: "#0F4D25", border: "1px solid rgba(15,77,37,0.2)" }}>
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#0F4D25" }} />
              Our Rice
            </span>

            {/* Headline */}
            <h1 className="hero-title banner-title text-[#111] leading-tight">
              The Finest Grains for{" "}
              <span style={{ color: "#0F4D25" }}>Authentic Taste</span>
            </h1>

            {/* Description */}
            <p className="hero-desc text-[#111] leading-relaxed max-w-xl">
              A diverse selection of authentic Indian rice varieties — each with its own distinctive character, flavor and culinary heritage. From everyday staples to cherished regional specialities.
            </p>

            {/* Stats row */}
            <div className="hero-stat flex flex-wrap gap-6 sm:gap-10 mt-2 pt-6 border-t border-white/10">
              {[
                { num: "10+", label: "Rice Varieties" },
                { num: "100%", label: "Export Quality" },
                { num: "4", label: "Continents Served" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="stat-num !text-[#0F4D25] !text-[28px] sm:!text-[32px] leading-none">{s.num}</span>
                  <span className="subpage-caption text-[#4A544A]">{s.label}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mt-1">
              <Link href="#rice-range" className="btn-primary inline-flex items-center gap-2">
                Explore Varieties <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/bkn/download/bnk-brochure.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn-red-outline inline-flex items-center justify-center gap-2 !border-[#C5C4C4] !bg-white !px-6 !py-2.5 !text-[16px] sm:!text-[18px] xl:!text-[20px] !text-[#111] transition-colors hover:!bg-[#F7F7F7]"
              >
                Download Brochure
              </a>
            </div>
          </div>

          {/* ── RIGHT: auto-slider ── */}
          <HeroSlider />
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 h-[40px] overflow-hidden">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-full" fill="white">
            <path d="M0,40 C360,0 1080,0 1440,40 L1440,40 L0,40 Z" />
          </svg>
        </div>
      </section>

      {/* ── Intro strip ── */}
      <section className="w-full bg-white border-b border-[#E8EFE0]">
        <div className="section-wid py-10">
          <AnimateIn direction="up">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
              <p className="subpage-body text-black max-w-2xl leading-relaxed">
                Our range caters to diverse tastes, cooking traditions and market preferences across domestic and international markets.
              </p>
              <div className="flex gap-6 shrink-0">
                {[
                  { num: "10+", label: "Rice Varieties" },
                  { num: String(marketCategoryCount), label: "Categories" },
                  { num: "100%", label: "Export Quality" },
                ].map((s, i) => (
                  <div key={s.label} className={`flex flex-col gap-1 text-center ${i > 0 ? "pl-6 border-l border-[#E0E8D8]" : ""}`}>
                    <span className="stat-num leading-none">{s.num}</span>
                    <span className="text-[13px] font-semibold uppercase tracking-wide text-[#4A544A]">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── Product Explorer ── */}
      <section id="rice-range" className="w-full bg-[#F7F9F4] section-pad overflow-x-hidden">
        <div className="section-wid">
          <AnimateIn direction="up">
            <div className="flex flex-col gap-3 mb-10">
              <h3 className="section-label">Our Rice Range</h3>
              <h2 className="section-ti">
                10+ Varieties.<br />
                <span className="text-green">One Trusted Source</span>
              </h2>
            </div>
          </AnimateIn>
          <AnimateIn direction="up" delay={100}>
            <ProductExplorer />
          </AnimateIn>
        </div>
      </section>

      {/* ── Quality assurance strip ── */}
      <section className="py-16 md:py-24 bg-[#FAFBF7] border-y border-[#E2EBD5]">
        <div className="section-wrap px-[5%]">
          <AnimateIn direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="section-label-sec">ACCREDITATION &amp; CERTIFICATIONS</p>
                <h2 className="section-ti !text-[#0F2013]">
                  Certified for <span className="text-green">Global Standards</span>
                </h2>
              </div>
              <p className="subpage-body text-[#444] max-w-xl leading-relaxed">
                Our operations and exports are backed by recognized Indian and international food safety, agricultural, and trade certifications.
              </p>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "FSSAI License",
                subtitle: "Food Safety & Standards Authority of India",
                validity: "Valid 2026 – 2027",
                img: "/bkn/certificate/FSSAI_Licence_First_Page.png",
                href: "/bkn/certificate/FSSAI%20LICENCE%20VAF%2026-27.pdf",
              },
              {
                title: "APEDA Certificate",
                subtitle: "Agricultural & Processed Food Products Export",
                validity: "Valid 2026 – 2031",
                img: "/bkn/certificate/APEDA_First_Page.png",
                href: "/bkn/certificate/VAF%20APEDA%20CERTIFICATE%20%202026-31.pdf",
              },
              {
                title: "Spices Board Certificate",
                subtitle: "Spices Board of India Registration",
                validity: "Certified Exporter",
                img: "/bkn/certificate/Spices_Board_First_Page.png",
                href: "/bkn/certificate/VAF%20-%20Spices%20Board%20Certificate.pdf",
              },
              {
                title: "Status Holder Certificate",
                subtitle: "Ministry of Commerce & Industry",
                validity: "Official Recognition",
                img: "/bkn/certificate/Status_Holder_First_Page.png",
                href: "/bkn/certificate/VILLAGE%20AGRO%20Status%20Holder%20Certificate%20Letter.pdf",
              },
            ].map((cert) => (
              <a
                key={cert.title}
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl border border-[#E2EBD5] overflow-hidden flex flex-col justify-between hover:border-[#0C5402]/50 hover:shadow-lg transition-all duration-300"
              >
                <div>
                  <div className="relative h-52 w-full bg-[#F4F8EF] border-b border-[#E2EBD5] overflow-hidden">
                    <Image
                      src={cert.img}
                      alt={cert.title}
                      width={400}
                      height={520}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/95 text-[#0C5402] border border-[#C8DFC0] shadow-sm">
                      {cert.validity}
                    </span>
                  </div>
                  <div className="p-5 pb-0">
                    <h3 className="subpage-h4 text-[#111] group-hover:text-[#0C5402] transition-colors mb-1.5">
                      {cert.title}
                    </h3>
                    <p className="subpage-card-description text-[#555] leading-relaxed mb-4">
                      {cert.subtitle}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-4 border-t border-[#F0F4EA] flex items-center justify-between text-sm font-semibold text-[#0C5402]">
                  <span>View Certificate</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <PackagingSection />

      {/* ── Private label CTA ── */}
      <section className="relative w-full overflow-hidden section-pad" style={{ backgroundColor: "#F8FFF7" }}>

        {/* Background image with dark overlay */}
        {/* <div className="absolute inset-0">
          <img src="/bkn/subpage/b5.webp" alt="" aria-hidden className="w-full h-full object-cover opacity-[0.06]" />
        </div> */}

        {/* Dot grid */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: "radial-gradient(circle, #0C5402 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

        {/* Glow */}
        <div aria-hidden className="pointer-events-none absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.12]"
          style={{ background: "radial-gradient(circle, #CFEF54 0%, transparent 65%)" }} />

        <div className="section-wid relative z-10">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-20 items-center">

            {/* Left: text */}
            <AnimateIn direction="left">
              <div className="flex flex-col gap-6">
                <span className="inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
                  style={{ backgroundColor: "#0C5402", color: "#CFEF54" }}>
                  <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#CFEF54" }} />
                  Private Label & Export
                </span>

                <h2 className="section-ti text-[#0F2013]">
                  Want These Varieties<br />
                  <span className="text-green">Under Your Brand?</span>
                </h2>

                <p className="text-black leading-relaxed max-w-lg subpage-body">
                  All fifteen varieties are available for private label packing. Tell us your variety, pack size and target market — we’ll handle the rest.
                </p>

                {/* Trust points */}
                <div className="flex flex-col gap-3">
                  {[
                    "Custom branding & label design support",
                    "Custom pack sizes for retail & bulk",
                    "Export-ready documentation & compliance",
                    "Flexible MOQ for new market entry",
                  ].map((pt) => (
                    <div key={pt} className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: "#0C5402" }} />
                      <span className="text-black">{pt}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 mt-2">
                  <Link href="/private-label" className="btn-primary inline-flex items-center gap-2">
                    Explore Private Label <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="/contact" className="btn-sec inline-flex items-center gap-2">
                    Get in Touch <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </AnimateIn>

            {/* Right: two action cards */}
            <AnimateIn direction="right">
              <div className="flex flex-col gap-4">

                {/* Card 1 — Private Label */}
                <div className="relative rounded-2xl overflow-hidden bg-white"
                  style={{ border: "1px solid #E4EDE0", boxShadow: "0 4px 24px rgba(15,32,19,0.07)" }}>
                  <div className="p-7 flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "#CFEF54" }}>
                      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" stroke="#0C5402" strokeWidth="2" strokeLinecap="round" /><path d="M16 3H8L6 7h12l-2-4z" stroke="#0C5402" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                    <h4 className="subpage-h4">Private Label Packing</h4>
                    <p className="subpage-card-description leading-relaxed text-[#555]">Your brand, our quality. We pack all fifteen varieties under your label with full export compliance.</p>
                    <Link href="/private-label" className="inline-flex items-center gap-1.5 text-[14px] font-bold mt-1 text-green">
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-[3px]" style={{ background: "linear-gradient(to right, #CFEF54, transparent)" }} />
                </div>

                {/* Card 2 — Request Sample */}
                <div className="relative rounded-2xl overflow-hidden bg-white"
                  style={{ border: "1px solid #E4EDE0", boxShadow: "0 4px 24px rgba(15,32,19,0.07)" }}>
                  <div className="p-7 flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "#F0F7E8", border: "1px solid #C8DFC0" }}>
                      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" stroke="#0C5402" strokeWidth="2" /><path d="M12 8v4l3 3" stroke="#0C5402" strokeWidth="2" strokeLinecap="round" /></svg>
                    </div>
                    <h4 className="subpage-h4">Request a Sample</h4>
                    <p className="subpage-card-description leading-relaxed text-[#555]">Evaluate quality before you commit. We ship samples of any variety to qualified buyers worldwide.</p>
                    <Link href="/contact" className="inline-flex items-center gap-1.5 text-[14px] font-bold mt-1 text-[#0C5402] hover:text-green transition-colors">
                      Contact us <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

    </main>
  );
}
