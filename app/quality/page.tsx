"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import PageHero from "@/components/PageHeroB";
import AnimateIn from "@/components/AnimateIn";

const testingCategories = [
  {
    id: "quality",
    title: "Quality Testing",
    label: "Physical",
    color: "#0C5402",
    accent: "#CFEF54",
    desc: "Every batch is checked for key quality characteristics to support consistency and product requirements.",
    items: [
      { name: "Grain Quality", detail: "Checks grain condition, size and uniformity.", icon: "🌾" },
      { name: "Whiteness", detail: "Assesses the degree of milling and the appearance of the rice.", icon: "⬜" },
      { name: "Moisture", detail: "Measures moisture levels to support proper storage and product quality.", icon: "💧" },
      { name: "Grain Length", detail: "Checks grain size and uniformity to meet product specifications.", icon: "📏" },
    ],
  },
  {
    id: "chemical",
    title: "Chemical Testing",
    label: "Chemical",
    color: "#0F4D25",
    accent: "#CFEF54",
    desc: "These tests help assess product safety and compliance with applicable requirements.",
    items: [
      { name: "Pesticide Residue", detail: "Checks for pesticide residues against applicable limits.", icon: "🧪" },
      { name: "Heavy Metal Analysis", detail: "Assesses heavy metal levels to support food safety requirements.", icon: "⚗️" },
      { name: "Nutritional Analysis", detail: "Evaluates the nutritional value of our rice.", icon: "📊" },
      { name: "Additive Testing", detail: "Checks for unwanted or undeclared additives, as applicable.", icon: "🔬" },
    ],
  },
  {
    id: "sensory",
    title: "Sensory Testing",
    label: "Sensory",
    color: "#1A6B35",
    accent: "#CFEF54",
    desc: "Rice quality also includes the characteristics customers value when preparing and serving it.",
    items: [
      { name: "Aroma", detail: "Assesses the rice's characteristic fragrance.", icon: "✨" },
      { name: "Flavour", detail: "Evaluates taste after cooking.", icon: "🍚" },
      { name: "Texture", detail: "Assesses the cooked rice's texture and consistency.", icon: "🤲" },
      { name: "Appearance", detail: "Checks the colour, shape and overall appearance of the grains.", icon: "👁️" },
    ],
  },
];

const processStages = [
  {
    num: "01", title: "Paddy Procurement", short: "Paddy",
    desc: "Quality begins with paddy procurement. We source paddy from trusted farming regions, selecting based on variety purity, moisture content and grain integrity to establish a strong foundation for the stages that follow.",
    img: "/bkn/subpage/Paddy%20Procurement.webp",
  },
  {
    num: "02", title: "Cleaning & Drying", short: "Clean",
    desc: "Paddy is cleaned to remove dust, stones and foreign matter, then dried to optimal moisture levels. Proper moisture control and storage practices help maintain grain quality throughout the production process.",
    img: "/bkn/subpage/Cleaning%20%26%20Drying.webp",
  },
  {
    num: "03", title: "Milling & Processing", short: "Mill",
    desc: "Modern milling equipment removes the husk and separates the grains. This stage is carefully managed to support grain quality and minimise breakage during processing.",
    img: "/bkn/subpage/Milling%20%26%20Processing.webp",
  },
  {
    num: "04", title: "Polishing", short: "Polish",
    desc: "Advanced polishing equipment gives the rice a clean, uniform finish. The degree of polishing is managed to meet product specifications and the appearance standards valued by our customers.",
    img: "/bkn/subpage/polish.webp",
  },
  {
    num: "05", title: "Sortex Colour Sorting", short: "Sort",
    desc: "Buhler Z+ Series Sortex machines identify and remove discoloured grains and unwanted impurities, supporting uniform appearance and batch consistency across every shipment.",
    img: "/bkn/subpage/sortex.webp",
  },
  {
    num: "06", title: "Quality Inspection", short: "Inspect",
    desc: "Quality checks are carried out by experienced personnel to assess product quality and consistency. Finished rice is checked against relevant product specifications and customer requirements before dispatch.",
    img: "/bkn/subpage/qty.webp",
  },
  {
    num: "07", title: "Packing & Dispatch", short: "Pack",
    desc: "Rice is packed using modern packing systems with options customised to product specifications and customer requirements. We adopt suitable storage and hygienic packing practices to protect rice quality until it reaches our customers.",
    img: "/bkn/subpage/p1.webp",
  },
];

function TestingTabs() {
  const [active, setActive] = useState(0);
  const cat = testingCategories[active];

  return (
    <div className="flex flex-col gap-0">
      {/* Tab bar */}
      <div className="flex border-b border-[#E0E8D8] overflow-x-auto no-scrollbar">
        {testingCategories.map((c, i) => (
          <button
            key={c.id}
            onClick={() => setActive(i)}
            className="flex-1 min-w-[120px] py-4 px-3 sm:px-4 text-[15px] sm:text-[18px] font-semibold transition-all duration-200 relative whitespace-nowrap"
            style={{
              color: active === i ? "#0C5402" : "#888",
              backgroundColor: active === i ? "#F8FFF7" : "transparent",
            }}
          >
            {c.title}
            {active === i && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-full" style={{ backgroundColor: "#CFEF54" }} />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-0 bg-[#F8FFF7] rounded-b-2xl overflow-hidden border border-t-0 border-[#E0E8D8]">

        {/* Left: visual */}
        <div className="flex flex-col items-center justify-center p-8 sm:p-10 xl:p-14 gap-6"
          style={{ background: "linear-gradient(135deg, #0F2013 0%, #0C5402 100%)" }}>

          {/* Radar — fully SVG-based, scales with container */}
          <div className="w-full max-w-[280px]">
            <svg viewBox="0 0 300 300" className="w-full h-auto" aria-hidden>
              {/* Concentric rings: 3 rings at r=120, 80, 40 */}
              {[120, 80, 40].map((r) => (
                <circle key={r} cx="150" cy="150" r={r}
                  fill="none" stroke="rgba(207,239,84,0.18)" strokeWidth="1" />
              ))}
              {/* Dashed lines from center to each icon (stop at r=86, just inside icon) */}
              {cat.items.map((item, idx) => {
                const angle = (idx / cat.items.length) * 2 * Math.PI - Math.PI / 2;
                const x2 = 150 + 86 * Math.cos(angle);
                const y2 = 150 + 86 * Math.sin(angle);
                return (
                  <line key={item.name}
                    x1="150" y1="150" x2={x2} y2={y2}
                    stroke="rgba(207,239,84,0.35)" strokeWidth="1.5" strokeDasharray="5 4" />
                );
              })}
              {/* Center dot */}
              <circle cx="150" cy="150" r="9" fill="#CFEF54" />
              <circle cx="150" cy="150" r="5" fill="#0C5402" />
              {/* Icon circles at r=110 orbit */}
              {cat.items.map((item, idx) => {
                const angle = (idx / cat.items.length) * 2 * Math.PI - Math.PI / 2;
                const cx = 150 + 110 * Math.cos(angle);
                const cy = 150 + 110 * Math.sin(angle);
                return (
                  <g key={item.name}>
                    {/* Shadow ring */}
                    <circle cx={cx} cy={cy} r="26" fill="rgba(0,0,0,0.15)" />
                    {/* Icon background */}
                    <circle cx={cx} cy={cy} r="24" fill="#CFEF54" />
                    {/* Emoji — centered exactly */}
                    <text
                      x={cx} y={cy}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="20"
                    >{item.icon}</text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="text-center">
            <span className="text-[13px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full"
              style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
              {cat.title}
            </span>
            <p className="text-[15px] sm:text-[16px] mt-3 max-w-[280px] leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
              {cat.desc}
            </p>
          </div>
        </div>

        {/* Right: items list */}
        <div className="flex flex-col justify-center p-6 sm:p-8 xl:p-12 gap-0">
          {cat.items.map((item, idx) => (
            <div key={item.name}
              className="flex gap-4 sm:gap-5 py-5 border-b border-[#E0E8D8] last:border-0 items-start">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-[20px] shrink-0"
                style={{ backgroundColor: "#F0F7E8", border: "1px solid #D0E8C0" }}>
                {item.icon}
              </div>
              <div>
                <span className="block text-[17px] sm:text-[18px] font-semibold text-[#0F2013]">{item.name}</span>
                <span className="block text-[15px] sm:text-[17px] text-[#555] mt-1 leading-relaxed">{item.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProcessJourneyA() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const INTERVAL = 3500;

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setActive((p) => (p + 1) % processStages.length);
    }, INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [paused]);

  const goTo = (i: number) => {
    setActive(i);
    setPaused(true);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  return (
    <div className="flex flex-col gap-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>

      {/* Step rows */}
      <div className="flex flex-col rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
        {processStages.map((stage, i) => {
          const isOpen = active === i;
          const isDone = i < active;
          return (
            <div key={stage.num} className="border-b last:border-b-0"
              style={{ borderColor: "rgba(255,255,255,0.07)" }}>

              {/* Header row */}
              <button onClick={() => goTo(i)} className="w-full text-left transition-colors duration-300"
                style={{ backgroundColor: isOpen ? "#0C5402" : isDone ? "#0a1f0e" : "#0F2013" }}>
                <div className="flex items-center gap-5 xl:gap-8 px-6 xl:px-10 py-4 xl:py-5">

                  {/* Circle */}
                  <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-bold text-[13px] transition-all duration-300"
                    style={{
                      backgroundColor: isOpen ? "#CFEF54" : isDone ? "#0C5402" : "rgba(255,255,255,0.07)",
                      color: isOpen ? "#0C5402" : "#CFEF54",
                      border: !isOpen && !isDone ? "1px solid rgba(255,255,255,0.12)" : "none",
                    }}>
                    {isDone
                      ? <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4"><path d="M5 12l4 4 8-8" stroke="#CFEF54" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      : <span style={{ color: isOpen ? "#0C5402" : "rgba(255,255,255,0.35)" }}>{stage.num}</span>
                    }
                  </div>

                  {/* Title */}
                  <div className="flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-widest block mb-0.5"
                      style={{ color: isOpen ? "#CFEF54" : "rgba(255,255,255,0.25)" }}>Step {stage.num}</span>
                    <h3 className="text-[17px] xl:text-[20px] font-semibold text-white leading-tight">{stage.title}</h3>
                  </div>

                  {/* Ghost num */}
                  <span className="hidden xl:block font-black select-none shrink-0"
                    style={{ fontSize: "clamp(28px,3.5vw,48px)", color: isOpen ? "rgba(207,239,84,0.18)" : "rgba(255,255,255,0.03)", lineHeight: 1 }}>
                    {stage.num}
                  </span>

                  {/* Thumbnail */}
                  {!isOpen && (
                    <div className="hidden xl:block w-12 h-12 rounded-lg overflow-hidden shrink-0">
                      <img src={stage.img} alt={stage.title} className="w-full h-full object-cover"
                        style={{ opacity: isDone ? 0.5 : 0.25 }} />
                    </div>
                  )}
                </div>

                {/* Auto-progress bar inside active row */}
                {isOpen && !paused && (
                  <div className="h-[2px] w-full" style={{ backgroundColor: "rgba(207,239,84,0.15)" }}>
                    <div className="h-full rounded-full"
                      style={{
                        backgroundColor: "#CFEF54",
                        animation: `progressFill ${INTERVAL}ms linear forwards`,
                      }} />
                  </div>
                )}
              </button>

              {/* Expanded panel */}
              <div className="overflow-hidden transition-all duration-500"
                style={{ maxHeight: isOpen ? "none" : 0 }}>
                <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px]" style={{ backgroundColor: "#071209" }}>
                  <div className="flex flex-col gap-5 px-6 xl:px-10 py-7">
                    <div className="w-8 h-[2px] rounded-full" style={{ backgroundColor: "#CFEF54" }} />
                    <p className="text-[16px] xl:text-[17px] leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>{stage.desc}</p>
                    <div className="flex items-center gap-4 mt-1">
                      {i < processStages.length - 1 ? (
                        <button onClick={() => goTo(i + 1)}
                          className="flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-[13px]"
                          style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
                          Next: {processStages[i + 1].title} <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <Link href="/contact"
                          className="flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-[13px]"
                          style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
                          Request Quality Specs <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                      <span className="text-[12px]" style={{ color: "rgba(255,255,255,0.25)" }}>
                        {i + 1} / {processStages.length}
                      </span>
                    </div>
                  </div>
                  <div className="relative hidden xl:block" style={{ minHeight: 200 }}>
                    <img src={stage.img} alt={stage.title} className="w-full h-full object-cover" style={{ minHeight: 200 }} />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #071209 0%, transparent 40%)" }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div>
        <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.07)" }}>
          <div className="h-full rounded-full transition-all duration-500"
            style={{ width: `${((active + 1) / processStages.length) * 100}%`, backgroundColor: "#CFEF54" }} />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[12px]" style={{ color: "rgba(255,255,255,0.3)" }}>Paddy Procurement</span>
          <span className="text-[12px]" style={{ color: "rgba(255,255,255,0.3)" }}>Packing & Dispatch</span>
        </div>
      </div>

      <style>{`
        @keyframes progressFill {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}


export default function QualityPage() {
  return (
    <main className="subpage">
      <PageHero
        label="Quality"
        title="Quality in"
        titleAccent="Every Grain."
        description="At BNK Foods, quality is built into every stage of rice processing, from paddy selection to final packaging."
        bgImage="/bkn/subpage/Our%20Commitment.webp"
        cta={{ label: "Explore Testing", href: "#testing" }}
        secondaryCta={{ label: "Our Process", href: "#process" }}
      />

      {/* ── Overview ── */}
      <section className="w-full bg-llgreen section-pad">
        <div className="section-wid">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-20 items-center">
            <AnimateIn direction="left">
              <div className="flex flex-col gap-6">
                <h3 className="section-label">Our Commitment</h3>
                <h2 className="section-ti">
                  Built Into<br />
                  <span className="text-green">Every Stage.</span>
                </h2>
                <p className="leading-relaxed">
                  At BNK Foods, quality is built into every stage of rice processing, from paddy selection to final packaging. Our quality control processes focus on grain quality, appearance, moisture and consistency to help ensure that every batch meets our product requirements.
                </p>
                <p className="leading-relaxed">
                  Supported by experienced professionals, modern equipment and careful inspection, we work to deliver rice that meets customer expectations across global markets.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn direction="right">
              <div className="relative rounded-xl overflow-hidden">
                <img src="/bkn/subpage/qty.webp" alt="BNK rice quality inspection" className="w-full object-cover rounded-xl" />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── Testing & Inspection — interactive tabs ── */}
      <section id="testing" className="w-full bg-white section-pad">
        <div className="section-wid">
          <AnimateIn direction="up">
            <div className="flex flex-col gap-3 mb-10">
              <h3 className="section-label">Testing & Inspection</h3>
              <h2 className="section-ti">
                How We Test<br />
                <span className="text-green">Every Batch.</span>
              </h2>
              <p className="leading-relaxed max-w-2xl text-[#555]">
                Select a testing category to explore what we check and why it matters for product quality and consistency.
              </p>
            </div>
          </AnimateIn>
          <AnimateIn direction="up" delay={100}>
            <TestingTabs />
          </AnimateIn>
        </div>
      </section>

      {/* ── Process Journey ── */}
      <section id="process" className="w-full bg-[#0F2013] section-pad">
        <div className="section-wid">
          <AnimateIn direction="up">
            <div className="flex flex-col gap-3 mb-10">
              <h3 className="section-label !text-[#CFEF54] !border-[#CFEF54]/20">Our Process</h3>
              <h2 className="section-ti !text-white">
                From Paddy to<br />
                <span style={{ color: "#CFEF54" }}>Final Pack.</span>
              </h2>
              <p className="text-[17px] leading-relaxed max-w-2xl" style={{ color: "rgba(255,255,255,0.6)" }}>
                Step through each stage of our rice processing journey — from paddy procurement to final dispatch.
              </p>
            </div>
          </AnimateIn>
          <AnimateIn direction="up" delay={100}>
            <ProcessJourneyA />
          </AnimateIn>

          <AnimateIn direction="up" delay={150}>
            <div className="mt-10 grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="p-7 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="w-8 h-[2px] rounded-full mb-4" style={{ backgroundColor: "#CFEF54" }} />
                <p className="text-[16px] leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Our quality control process begins with paddy procurement and continues through cleaning, drying, milling, polishing, colour sorting and packaging. Checks at key stages help us identify quality issues and maintain consistency throughout production.
                </p>
              </div>
              <div className="p-7 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="w-8 h-[2px] rounded-full mb-4" style={{ backgroundColor: "#CFEF54" }} />
                <p className="text-[16px] leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Our trained team uses appropriate testing methods and modern equipment to assess product quality. Before dispatch, finished rice is checked against relevant product specifications and customer requirements. We adopt suitable storage and hygienic packing practices to protect rice quality until it reaches our customers.
                </p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

    </main>
  );
}
