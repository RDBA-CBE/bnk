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

const products = [
  {
    id: "thanjavur-ponni",
    code: "01",
    name: "Thanjavur Ponni Raw Rice",
    category: "Raw Rice",
    origin: "Tamil Nadu",
    grain: "Medium Grain",
    tag: "Everyday Staple",
    tagColor: "#0C5402",
    tagBg: "#CFEF54",
    intro: "Experience the authentic taste of Tamil Nadu with BNK Foods Thanjavur Ponni Raw Rice. Carefully selected for its quality and natural taste, this rice is perfect for everyday meals. With its delightful texture and wholesome goodness, it brings the comforting taste of tradition to every plate.",
    features: [
      "Mild and pleasant flavour",
      "Soft texture when cooked",
      "Perfect for everyday meals",
      "Ideal for traditional South Indian cuisine",
    ],
    image: "/bkn/products/Thanjavur-Ponni-Raw-Rice.webp",
  },
  {
    id: "white-ponni-boiled",
    code: "02",
    name: "Thanjavur White Ponni Boiled Rice",
    category: "Boiled Rice",
    origin: "Tamil Nadu",
    grain: "Medium Grain",
    tag: "South Indian Classic",
    tagColor: "#0C5402",
    tagBg: "#CFEF54",
    intro: "BNK Foods White Ponni Boiled Rice brings the goodness of tradition with its mild flavour and is a trusted choice for preparing authentic South Indian meals. Processed to preserve its wholesome qualities, this rice cooks into soft, delicious grains that complement a variety of everyday dishes.",
    features: [
      "Medium-grain rice variety",
      "Soft & fluffy texture",
      "Wholesome goodness",
      "Versatile for everyday cooking",
      "Perfect for lemon rice, tamarind rice, sambar & curd rice",
    ],
    image: "/bkn/products/Thanjavur-Ponni-Boiled-Rice.webp",
  },
  {
    id: "sona-masoori",
    code: "03",
    name: "Sona Masoori Rice",
    category: "Raw Rice",
    origin: "Andhra Pradesh / Karnataka",
    grain: "Medium Grain",
    tag: "Light & Aromatic",
    tagColor: "#0C5402",
    tagBg: "#CFEF54",
    intro: "Light, aromatic and delightfully versatile, BNK Foods Sona Masoori Rice is a wonderful choice for everyday cooking. Known for its delicate texture and pleasant taste, it pairs beautifully with a variety of dishes, making every family meal a satisfying experience.",
    features: [
      "Light & fluffy texture",
      "Delicate aroma",
      "Easy to pair with everyday dishes",
      "Ideal for South Indian & multi-cuisine cooking",
    ],
    image: "/bkn/products/Sona-Masoori-Rice.webp",
  },
  {
    id: "idly-dosa",
    code: "04",
    name: "Idly / Dosa Rice",
    category: "Specialty Rice",
    origin: "Tamil Nadu",
    grain: "Short Grain",
    tag: "Batter Specialist",
    tagColor: "#fff",
    tagBg: "#0C5402",
    intro: "BNK Foods Idly / Dosa Rice is a kitchen essential for making traditional rice-based batters and is suitable for delicious South Indian breakfast preparations. Create soft, fluffy idlis and crispy dosas and enjoy the authentic taste of tradition in every bite.",
    features: [
      "Suitable for idly & dosa batter",
      "Ideal for traditional South Indian breakfasts",
      "Versatile for regional rice-based preparations",
      "Hygienically processed and packed",
    ],
    image: "/bkn/products/Idly-Dosa-Rice.webp",
  },
  {
    id: "jeerakasala",
    code: "05",
    name: "Jeerakasala Rice",
    category: "Aromatic Rice",
    origin: "Kerala",
    grain: "Small Grain",
    tag: "Premium Aromatic",
    tagColor: "#0C5402",
    tagBg: "#CFEF54",
    intro: "BNK Foods Jeerakasala Rice, also known as Kaima rice, is a treasured rice variety known for its small, aromatic grains. Its characteristic fragrance and delightful taste make it an excellent choice for authentic, flavourful biryanis and special festive meals.",
    features: [
      "Distinctive natural aroma",
      "Delicate, short-grain variety",
      "Ideal for Malabar Biryani",
      "Perfect for regional specialities & festive feasts",
    ],
    image: "/bkn/products/Jeerakasala-Rice.webp",
  },
  {
    id: "palakkadan-matta",
    code: "06",
    name: "Palakkadan Matta Rice",
    category: "Red Rice",
    origin: "Kerala",
    grain: "Medium Grain",
    tag: "Traditional Red Rice",
    tagColor: "#fff",
    tagBg: "#7B3F00",
    intro: "BNK Foods Palakkadan Matta Rice, also known as Rose Matta Rice, is recognised for its distinctive reddish-brown colour, bold grains and earthy flavor. This traditional rice variety adds character to every meal and pairs beautifully with a variety of curries, vegetables and traditional meals.",
    features: [
      "Characteristic reddish-brown colour",
      "Hearty texture",
      "Rich, earthy taste",
      "Traditional favourite in Kerala cuisine",
    ],
    image: "/bkn/products/Palakkadan-Matta%20-Rice.webp",
  },
  {
    id: "vadi-matta",
    code: "07",
    name: "Vadi Matta Rice",
    category: "Parboiled Rice",
    origin: "Kerala",
    grain: "Medium Grain",
    tag: "Hearty & Traditional",
    tagColor: "#fff",
    tagBg: "#0C5402",
    intro: "BNK Foods Vadi Matta Rice, known for its traditional appeal and characteristic grain texture, is a great choice for hearty, satisfying meals. Well suited to regional meals, it complements hearty curries, vegetable preparations and a variety of traditional dishes.",
    features: [
      "Traditional Matta-style rice",
      "Characteristic colour and grain profile",
      "Suitable for regional cuisines",
      "Complements curries and traditional meals",
    ],
    image: "/bkn/products/Vadi-Matta-Rice.webp",
  },
];

const slides = [
  { id: "thanjavur-ponni",    name: "Thanjavur Ponni Raw Rice",          category: "Raw Rice",       img: "/bkn/subpage/b3.webp" },
  { id: "white-ponni-boiled", name: "Thanjavur White Ponni Boiled Rice", category: "Boiled Rice",    img: "/bkn/subpage/b4.webp" },
  { id: "sona-masoori",       name: "Sona Masoori Rice",                 category: "Raw Rice",       img: "/bkn/subpage/b5.webp" },
  { id: "idly-dosa",          name: "Idly / Dosa Rice",                  category: "Specialty Rice", img: "/bkn/subpage/b6.webp" },
  { id: "jeerakasala",        name: "Jeerakasala Rice",                  category: "Aromatic Rice",  img: "/bkn/subpage/b7.webp" },
  { id: "palakkadan-matta",   name: "Palakkadan Matta Rice",             category: "Red Rice",       img: "/bkn/subpage/b8.webp" },
  { id: "vadi-matta",         name: "Vadi Matta Rice",                   category: "Parboiled Rice", img: "/bkn/subpage/b3.webp" },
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
          Non-Basmati EOU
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
  const [activeId, setActiveId] = useState(products[0].id);
  const [animating, setAnimating] = useState(false);
  const detailRef = useRef<HTMLDivElement>(null);
  const selectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = marketProducts.find((p) => p.id === activeId) ?? marketProducts[0];

  useEffect(() => {
    return () => {
      if (selectTimeoutRef.current) clearTimeout(selectTimeoutRef.current);
    };
  }, [marketProducts]);

  const select = (id: string) => {
    if (id === current.id) return;
    if (selectTimeoutRef.current) clearTimeout(selectTimeoutRef.current);
    setAnimating(true);
    selectTimeoutRef.current = setTimeout(() => {
      setActiveId(id);
      setAnimating(false);
    }, 220);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[320px_1fr] gap-0 rounded-2xl overflow-hidden border border-[#E0E8D8] shadow-sm">

      {/* ── LEFT: product list ── */}
      <div className="bg-[#0C5402] flex flex-col">
        <div className="px-6 py-5 border-b border-white/10">
          <p className="text-[12px] font-bold uppercase tracking-widest text-white/50">Select Variety</p>
        </div>
        {marketProducts.map((p) => (
          <button
            key={p.id}
            onClick={() => select(p.id)}
            className={`group flex items-center gap-4 px-6 py-4 text-left transition-all duration-200 border-b border-white/[0.07] last:border-0 ${
              current.id === p.id
                ? "bg-[#CFEF54]"
                : "hover:bg-white/10"
            }`}
          >
            <span className={`text-[12px] font-bold tabular-nums shrink-0 ${current.id === p.id ? "text-[#0C5402]" : "text-white/30"}`}>
              {p.code}
            </span>
            <span className={`text-[16px] font-medium leading-snug ${current.id === p.id ? "text-[#0C5402] font-semibold" : "text-white/80 group-hover:text-white"}`}>
              {p.name}
            </span>
            {current.id === p.id && (
              <ArrowRight className="w-4 h-4 ml-auto shrink-0 text-[#0C5402]" />
            )}
          </button>
        ))}
      </div>

      {/* ── RIGHT: product detail ── */}
      <div
        ref={detailRef}
        className={`bg-white flex flex-col xl:flex-row transition-opacity duration-220 ${animating ? "opacity-0" : "opacity-100"}`}
        style={{ transition: "opacity 0.22s ease" }}
      >
        {/* Image */}
        <div className="relative xl:w-[45%] aspect-[4/3] xl:aspect-auto max-h-[320px] xl:max-h-none bg-[#FAF7EA] shrink-0 overflow-hidden">
          <Image
            key={current.id}
            src={current.image}
            alt={current.name}
            fill
            className="object-contain p-10"
            sizes="(max-width: 1280px) 100vw, 40vw"
            priority
          />
          {/* Counter badge */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 flex items-center gap-2">
            <span className="text-[13px] font-bold text-[#0C5402]">{current.code}</span>
            <span className="text-[#ccc]">/</span>
            <span className="text-[13px] text-[#999]">
              {String(marketProducts.length).padStart(2, "0")}
            </span>
          </div>
          {/* Category tag */}
          <div
            className="absolute bottom-4 left-4 px-3 py-1 rounded-full text-[13px] font-semibold"
            style={{ backgroundColor: current.tagBg, color: current.tagColor }}
          >
            {current.tag}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-6 p-8 xl:p-10 flex-1">
          {/* Meta */}
          <div className="flex flex-wrap gap-3">
            <span className="text-[13px] bg-[#F0F7E8] text-[#0C5402] font-semibold px-3 py-1 rounded-full">{current.category}</span>
            <span className="text-[13px] bg-[#F5F5F0] text-[#555] font-medium px-3 py-1 rounded-full">Origin: {current.origin}</span>
            <span className="text-[13px] bg-[#F5F5F0] text-[#555] font-medium px-3 py-1 rounded-full">{current.grain}</span>
          </div>

          <h2 className="section-ti text-[#0F2013] leading-tight">{current.name}</h2>

          <p className="text-[17px] leading-relaxed text-[#555]">{current.intro}</p>

          {/* Features */}
          <div className="flex flex-col gap-2.5">
            {current.features.map((f) => (
              <div key={f} className="flex items-start gap-3">
                <div className="mt-1.5 w-4 h-4 rounded-full bg-[#CFEF54] flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" className="w-2.5 h-2.5">
                    <path d="M5 12l4 4 8-8" stroke="#0C5402" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-[16px] text-[#333]">{f}</span>
              </div>
            ))}
          </div>

          {/* Product info pills */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-[#F0F0E8] mt-auto">
            {["Available Pack Sizes", "Nutritional Information", "Packaging"].map((info) => (
              <button key={info} className="flex items-center gap-1.5 text-[14px] font-semibold text-[#0C5402] border border-[#C8DFC0] rounded-full px-4 py-2 hover:bg-[#F0F7E8] transition-colors">
                {info}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>
        </div>
      </div>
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
    { size: "1 kg",   type: "Consumer Retail",    fill: 10 },
    { size: "5 kg",   type: "Retail / Wholesale", fill: 25 },
    { size: "10 kg",  type: "Wholesale",          fill: 45 },
    { size: "25 kg",  type: "Bulk Export",        fill: 65 },
    { size: "50 kg",  type: "Bulk Export",        fill: 85 },
    { size: "Custom", type: "Private Label",      fill: 100 },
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
                <span style={{ color: "#CFEF54" }}>Market Need.</span>
              </h2>
            </div>
            <p className="text-white/60 text-[17px] max-w-md leading-relaxed xl:text-right">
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
              {["/bkn/subpage/p1.webp", "/bkn/subpage/p2.webp", "/bkn/subpage/p1.webp", "/bkn/subpage/p2.webp"].map((src, i) => (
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
            <div className="rounded-2xl p-3 flex flex-col gap-1 h-full"
              style={{ background: "rgba(207,239,84,0.08)", border: "1px solid rgba(207,239,84,0.2)" }}
            >
              <h4 className="text-[18px] font-semibold text-white">Packaging Materials</h4>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                {["PP Woven Bags", "BOPP Laminated Bags", "Non-Woven Bags", "Jute Bags", "Custom Material on Request"].map((mat) => (
                  <div key={mat} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: "#CFEF54" }} />
                    <span className="text-[13px] text-white/75">{mat}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn-primary mt-auto !bg-[#CFEF54] !text-[#0C5402] !text-[15px] !font-bold !px-3 !py-1.5 hover:opacity-90">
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
              <span style={{ color: "#0F4D25" }}>Authentic Taste.</span>
            </h1>

            {/* Description */}
            <p className="hero-desc text-[#111] text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed max-w-xl">
              A diverse selection of authentic Indian rice varieties — each with its own distinctive character, flavor and culinary heritage. From everyday staples to cherished regional specialities.
            </p>

            {/* Stats row */}
            <div className="hero-stat flex flex-wrap gap-6 sm:gap-10 mt-2 pt-6 border-t border-white/10">
              {[
                { num: String(marketProductCount), label: "Rice Varieties" },
                { num: "100%", label: "Non-Basmati EOU" },
                { num: "4", label: "Continents Served" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="text-[28px] sm:text-[32px] font-semibold leading-none" style={{ color: "#0F4D25" }}>{s.num}</span>
                  <span className="text-[13px] font-semibold uppercase tracking-wider text-[#4A544A]">{s.label}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mt-1">
              <Link href="#rice-range" className="btn-primary inline-flex items-center gap-2">
                Explore Varieties <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 text-[#0F2013] hover:text-[#0F4D25] transition-colors text-[17px] font-semibold">
                Request a Sample <ArrowRight className="w-4 h-4" />
              </Link>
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
              <p className="text-[18px] text-[#555] max-w-2xl leading-relaxed">
                Our range caters to diverse tastes, cooking traditions and market preferences across domestic and international markets.
              </p>
              <div className="flex gap-6 shrink-0">
                {[
                  { num: String(marketProductCount), label: "Rice Varieties" },
                  { num: String(marketCategoryCount), label: "Categories" },
                  { num: "100%", label: "Non-Basmati EOU" },
                ].map((s, i) => (
                  <div key={s.label} className={`flex flex-col gap-1 text-center ${i > 0 ? "pl-6 border-l border-[#E0E8D8]" : ""}`}>
                    <span className="stat-num leading-none">{s.num}</span>
                    <span className="text-[13px] font-semibold uppercase tracking-wide text-[#888]">{s.label}</span>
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
                {marketProductCount} Varieties.<br />
                <span className="text-green">One Trusted Source.</span>
              </h2>
            </div>
          </AnimateIn>
          <AnimateIn direction="up" delay={100}>
            <ProductExplorer />
          </AnimateIn>
        </div>
      </section>

      {/* ── Quality assurance strip ── */}
      <section className="w-full bg-white section-pad">
        <div className="section-wid">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-12 items-center">
            <AnimateIn direction="left">
              <div className="flex flex-col gap-6">
                <h3 className="section-label">Quality You Can Count On</h3>
                <h2 className="section-ti">
                  Every Grain.<br />
                  <span className="text-green">Every Shipment.</span>
                </h2>
                <p className="leading-relaxed">
                  Every variety we supply goes through our rigorous 7-step processing pipeline — from paddy selection and cleaning to milling, polishing, sortex colour sorting, quality inspection and packing.
                </p>
                <div className="flex flex-col gap-3 mt-2">
                  {[
                    "USFDA Registered Exporter",
                    "100% EOU in Non-Basmati Rice",
                    "Strict Quality Control at Every Stage",
                    "Hygienic Processing & Export-Ready Packing",
                    "Flexible Packaging: 1kg to 50kg bags",
                    "Private Label & Custom Branding Available",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#CFEF54] flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3">
                          <path d="M5 12l4 4 8-8" stroke="#0C5402" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <span className="text-[17px] font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <Link href="/contact" className="btn-primary mt-2">
                  Request a Sample
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimateIn>
            <AnimateIn direction="right">
              <div className="relative rounded-xl overflow-hidden">
                <img src="/bkn/subpage/qty.webp" alt="BNK rice quality inspection" className="w-full h-full object-cover rounded-xl" />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      <PackagingSection />

      {/* ── Private label CTA ── */}
      <section className="relative w-full overflow-hidden section-pad" style={{ backgroundColor: "#F8FFF7" }}>

        {/* Background image with dark overlay */}
        <div className="absolute inset-0">
          <img src="/bkn/subpage/b5.webp" alt="" aria-hidden className="w-full h-full object-cover opacity-[0.06]" />
        </div>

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

                <p className="text-[#555] text-[17px] sm:text-[18px] leading-relaxed max-w-lg">
                  All seven varieties are available for private label packing. Tell us your variety, pack size and target market — we’ll handle the rest.
                </p>

                {/* Trust points */}
                <div className="flex flex-col gap-3">
                  {[
                    "Custom branding & label design support",
                    "Pack sizes from 1 kg to 50 kg",
                    "Export-ready documentation & compliance",
                    "Flexible MOQ for new market entry",
                  ].map((pt) => (
                    <div key={pt} className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: "#0C5402" }} />
                      <span className="text-[#444] text-[16px]">{pt}</span>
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
                      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" stroke="#0C5402" strokeWidth="2" strokeLinecap="round"/><path d="M16 3H8L6 7h12l-2-4z" stroke="#0C5402" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <h4 className="text-[20px] font-semibold text-[#0F2013]">Private Label Packing</h4>
                    <p className="text-[#666] text-[15px] leading-relaxed">Your brand, our quality. We pack all seven varieties under your label with full export compliance.</p>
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
                      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" stroke="#0C5402" strokeWidth="2"/><path d="M12 8v4l3 3" stroke="#0C5402" strokeWidth="2" strokeLinecap="round"/></svg>
                    </div>
                    <h4 className="text-[20px] font-semibold text-[#0F2013]">Request a Sample</h4>
                    <p className="text-[#666] text-[15px] leading-relaxed">Evaluate quality before you commit. We ship samples of any variety to qualified buyers worldwide.</p>
                    <Link href="/contact" className="inline-flex items-center gap-1.5 text-[14px] font-bold mt-1 text-[#888] hover:text-green transition-colors">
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
