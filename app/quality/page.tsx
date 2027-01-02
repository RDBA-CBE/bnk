"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FlaskConical, Microscope, Sparkles } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import AnimateIn from "@/components/AnimateIn";
import AccreditationSection from "@/components/AccreditationSection";

const testingCategories = [
  {
    id: "quality",
    icon: <Microscope className="w-5 h-5" />,
    title: "Quality Testing",
    desc: "Every batch is checked for key quality characteristics to support consistency and product requirements.",
    items: [
      { name: "Grain Quality", detail: "Checks grain condition, size and uniformity." },
      { name: "Whiteness", detail: "Assesses the degree of milling and the appearance of the rice." },
      { name: "Moisture", detail: "Measures moisture levels to support proper storage and product quality." },
      { name: "Grain Length", detail: "Checks grain size and uniformity to meet product specifications." },
    ],
  },
  {
    id: "chemical",
    icon: <FlaskConical className="w-5 h-5" />,
    title: "Chemical Testing",
    desc: "These tests help assess product safety and compliance with applicable requirements.",
    items: [
      { name: "Pesticide Residue Testing", detail: "Checks for pesticide residues against applicable limits." },
      { name: "Heavy Metal Analysis", detail: "Assesses heavy metal levels to support food safety requirements." },
      { name: "Nutritional Analysis", detail: "Evaluates the nutritional value of our rice." },
      { name: "Additive Testing", detail: "Checks for unwanted or undeclared additives, as applicable." },
    ],
  },
  {
    id: "sensory",
    icon: <Sparkles className="w-5 h-5" />,
    title: "Sensory Testing",
    desc: "Rice quality also includes the characteristics customers value when preparing and serving it.",
    items: [
      { name: "Aroma", detail: "Assesses the rice's characteristic fragrance." },
      { name: "Flavour", detail: "Evaluates taste after cooking." },
      { name: "Texture", detail: "Assesses the cooked rice's texture and consistency." },
      { name: "Appearance", detail: "Checks the colour, shape and overall appearance of the grains." },
    ],
  },
];

const processStages = [
  { num: "01", title: "Paddy Procurement", desc: "Quality begins with paddy procurement. We source paddy from trusted farming regions, selecting based on variety purity, moisture content and grain integrity.", img: "/bkn/subpage/Paddy%20Selection.webp" },
  { num: "02", title: "Cleaning & Drying", desc: "Paddy is cleaned to remove dust, stones and foreign matter, then dried to optimal moisture levels. Proper moisture control and storage practices help maintain grain quality.", img: "/bkn/subpage/Cleaning%20%26%20Drying.webp" },
  { num: "03", title: "Milling & Processing", desc: "Modern milling equipment removes the husk and separates the grains. This stage is carefully managed to support grain quality and minimise breakage during processing.", img: "/bkn/subpage/Milling%20%26%20Processing.webp" },
  { num: "04", title: "Polishing", desc: "Advanced polishing equipment gives the rice a clean, uniform finish. The degree of polishing is managed to meet product specifications and the appearance standards valued by our customers.", img: "/bkn/subpage/polish.webp" },
  { num: "05", title: "Grading & Colour Sorting", desc: "Buhler Z+ Series Sortex machines identify and remove discoloured grains and unwanted impurities, supporting uniform appearance and batch consistency across every shipment.", img: "/bkn/subpage/sortex.webp" },
  { num: "06", title: "Quality Inspection", desc: "Quality checks are carried out by experienced personnel to assess product quality and consistency. Finished rice is checked against relevant product specifications and customer requirements before dispatch.", img: "/bkn/subpage/qty.webp" },
  { num: "07", title: "Packing & Dispatch", desc: "Rice is packed using modern packing systems with options customised to product specifications and customer requirements. We adopt suitable storage and hygienic packing practices to protect rice quality until it reaches our customers.", img: "/bkn/subpage/p1.webp" },
];

function TestingTabs() {
  return (
    <div className="flex flex-col gap-5">
      {testingCategories.map((cat) => (
        <div
          key={cat.id}
          className="bg-white rounded-2xl border border-[#DCE5D0] p-6 md:p-8 flex flex-col lg:flex-row gap-6 lg:gap-10 items-start hover:border-[#0C5402]/40 hover:shadow-md transition-all duration-300"
        >
          {/* Left: Category Summary */}
          <div className="lg:w-1/3 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#F0F7E8] text-[#0C5402] border border-[#C8DFC0] flex items-center justify-center shrink-0">
              {cat.icon}
            </div>
            <div>
              <h3 className="subpage-h4 !text-[#0F2013] mb-1.5">{cat.title}</h3>
              <p className="subpage-card-description text-[#555] leading-relaxed">
                {cat.desc}
              </p>
            </div>
          </div>

          {/* Right: 2-Column Test Items */}
          <div className="lg:w-2/3 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cat.items.map((item) => (
              <div
                key={item.name}
                className="rounded-xl bg-[#FAFBF7] border border-[#EEF4E8] p-4 hover:border-[#0C5402]/30 hover:bg-white transition-all"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="w-5 h-5 rounded-full bg-[#CFEF54] text-[#0C5402] flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3">
                      <path d="M5 12l4 4 8-8" stroke="#0C5402" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <p className="subpage-h5 text-[#0F2013]">
                    {item.name}
                  </p>
                </div>
                <p className="subpage-card-description text-[#555] leading-relaxed pl-7">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProcessJourney() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const INTERVAL = 3500;
  const stage = processStages[active];

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => setActive((p) => (p + 1) % processStages.length), INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [paused]);

  const goTo = (i: number) => {
    setActive(i);
    setPaused(true);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  return (
    <div className="flex flex-col gap-5" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div role="group" aria-label="Rice processing stages" className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
        {processStages.map((stage, i) => {
          const isOpen = active === i;
          return (
            <button
              key={stage.num}
              type="button"
              onClick={() => goTo(i)}
              aria-pressed={isOpen}
              className="flex min-h-[88px] flex-col items-start gap-2 rounded-xl border p-3 text-left transition-colors duration-200 sm:p-4"
              style={{
                backgroundColor: isOpen ? "#CFEF54" : "rgba(255,255,255,0.04)",
                borderColor: isOpen ? "#CFEF54" : "rgba(255,255,255,0.12)",
                color: isOpen ? "#0C5402" : "#fff",
              }}
            >
              <span
                className="text-[12px] font-semibold uppercase tracking-widest"
                style={{ color: isOpen ? "#0C5402" : "rgba(207,239,84,0.8)" }}
              >
                Step {stage.num}
              </span>
              <span className="text-[13px] font-semibold leading-snug sm:text-[14px]">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="h-[3px] overflow-hidden rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.12)" }}>
        {!paused && (
          <div
            key={active}
            className="h-full rounded-full"
            style={{ backgroundColor: "#CFEF54", animation: `heroProgress ${INTERVAL}ms linear forwards` }}
          />
        )}
      </div>

      <div className="grid overflow-hidden rounded-2xl border border-[#E0E8D8] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)] xl:grid-cols-[1.05fr_0.95fr]">
        <div className="order-2 flex flex-col items-start p-6 sm:p-8 xl:order-1 xl:p-10">
          <span className="product-badge bg-[#F0F7E8] text-[#0C5402]">
            Process stage {stage.num} of {processStages.length}
          </span>
          <h3 className="subpage-h3 mt-5 leading-tight text-[#0F2013]">
            {stage.title}
          </h3>
          <div className="mt-4 h-[3px] w-12 rounded-full bg-[#659C05]" />
          <p className="subpage-card-description mt-5 leading-relaxed text-[#444]">
            {stage.desc}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {active < processStages.length - 1 ? (
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                className="btn-primary transition-colors hover:bg-[#568D00]"
              >
                Next: {processStages[active + 1].title}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            ) : (
              <Link
                href="/contact"
                className="btn-primary transition-colors hover:bg-[#568D00]"
              >
                Request Quality Specs
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            )}
            <span className="text-[13px] font-semibold uppercase tracking-wider text-[#777]">
              {active + 1} / {processStages.length}
            </span>
          </div>
        </div>

        <div className="relative order-1 min-h-[220px] overflow-hidden bg-[#E8EFE0] sm:min-h-[300px] xl:order-2 xl:min-h-[400px]">
          <Image
            src={stage.img}
            alt={stage.title}
            fill
            sizes="(max-width: 1279px) 100vw, 45vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, transparent 48%, rgba(15,32,19,0.72) 100%)" }}
          />
          <span className="absolute bottom-5 left-5 product-badge border border-white/25 bg-[#0F2013]/65 text-white backdrop-blur-sm">
            Step {stage.num} · BNK Quality Process
          </span>
        </div>
      </div>

      <div>
        <div className="flex justify-between">
          <span className="text-[12px]" style={{ color: "rgba(255,255,255,0.8)" }}>Paddy Procurement</span>
          <span className="text-[12px]" style={{ color: "rgba(255,255,255,0.8)" }}>Packing & Dispatch</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${((active + 1) / processStages.length) * 100}%`, backgroundColor: "#CFEF54" }} />
        </div>
      </div>
    </div>
  );
}

export default function QualityPage() {
  return (
    <main className="subpage">

      {/* ── HERO ── */}
      <section className="subpage-hero relative w-full overflow-hidden" style={{ backgroundColor: "#F1FFF1", minHeight: "clamp(480px,54vw,700px)" }}>
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: "radial-gradient(circle, #0F4D25 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div aria-hidden className="pointer-events-none absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full opacity-[0.10]"
          style={{ background: "radial-gradient(circle, #0F4D25 0%, transparent 65%)" }} />

        <div className="section-wid relative z-10 flex flex-col xl:flex-row items-center gap-10 xl:gap-0"
          style={{ paddingTop: "clamp(3rem,6vw,5.5rem)", paddingBottom: "clamp(3rem,6vw,5.5rem)" }}>

          {/* LEFT */}
          <div className="flex flex-col gap-5 xl:w-[52%] xl:pr-16 shrink-0">
            <div className="hero-breadcrumb flex items-center gap-2 text-[#4A544A] text-[14px] font-medium">
              <Link href="/" className="hover:text-[#0F4D25] transition-colors">Home</Link>
              <span>/</span>
              <span style={{ color: "#0F4D25" }}>Quality</span>
            </div>

            <span className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "rgba(15,77,37,0.08)", color: "#0F4D25", border: "1px solid rgba(15,77,37,0.2)" }}>
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#0F4D25" }} />
              Quality
            </span>

            <h1 className="hero-title banner-title text-[#111] leading-tight">
              Quality in{" "}
              <span style={{ color: "#0F4D25" }}>Every Grain</span>
            </h1>

            <p className="hero-desc text-[#111] leading-relaxed max-w-xl">
              At BNK Foods, quality is built into every stage of rice processing, from paddy selection to final packaging. Our quality control processes focus on grain quality, appearance, moisture and consistency.
            </p>

            <div className="hero-stat flex flex-wrap gap-6 sm:gap-10 mt-2 pt-6 border-t border-white/10">
              {[
                { num: "7", label: "Process Stages" },
                { num: "3", label: "Testing Categories" },
                { num: "100%", label: "Export Oriented" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="stat-num !text-[#0F4D25] !text-[28px] sm:!text-[32px] leading-none">{s.num}</span>
                  <span className="subpage-caption text-[#4A544A]">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-1">
              <Link href="#testing" className="btn-primary inline-flex items-center gap-2">
                Explore Testing <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="#process" className="btn-red-outline justify-center !border-[#C5C4C4] !bg-white !text-[#111] transition-colors hover:!bg-[#F7F7F7]">
                Our Process
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative xl:flex-1 w-full xl:w-auto">
            <div className="absolute -inset-3 rounded-2xl opacity-20 pointer-events-none" style={{ border: "1px solid #CFEF54" }} />
            <div className="relative rounded-2xl overflow-hidden" style={{ height: "clamp(260px,38vw,520px)" }}>
              <img src="/bkn/infrastructure/bnk-rice-quality-testing-inspection.webp" alt="BNK quality inspection" className="w-full h-full object-cover" />
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(15,32,19,0.7) 0%, rgba(15,32,19,0.1) 50%, transparent 100%)" }} />
              <div className="absolute top-4 right-4 product-badge gap-2"
                style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C5402] inline-block" />
                Quality Certified
              </div>
              <div className="absolute bottom-4 left-4">
                <p className="subpage-caption text-white/80 font-medium">Puducherry, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[40px] overflow-hidden">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-full" fill="white">
            <path d="M0,40 C360,0 1080,0 1440,40 L1440,40 L0,40 Z" />
          </svg>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="w-full bg-white section-pad">
        <div className="section-wid">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-20 items-center">
            <AnimateIn direction="left">
              <div className="flex flex-col gap-6">
                <h3 className="section-label">Our Commitment</h3>
                <h2 className="section-ti">
                  Built Into<br />
                  <span className="text-green">Every Stage</span>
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
                <img src="/bkn/infrastructure/bnk-buhler-sortex-machine.webp" alt="BNK rice quality" className="w-full object-cover rounded-xl" />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── Testing & Inspection ── */}
      <section id="testing" className="relative w-full overflow-hidden bg-[#F8FFF7] section-pad">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.12]"
          style={{ backgroundImage: "url('/bkn/quality-bg.png')" }}
        />
        <div className="section-wid relative z-10">
          <AnimateIn direction="up">
            <h3 className="section-label !mb-4">Testing &amp; Inspection</h3>
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-10">
              <h2 className="section-ti">
                How We Test<br />
                <span className="text-green">Every Batch</span>
              </h2>
              <p className="subpage-body leading-relaxed max-w-xl text-black">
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
      <section id="process" className="w-full bg-[#0F2013] section-pad darkbg-g">
        <div className="section-wid">
          <AnimateIn direction="up">
            <h3 className="section-label !mb-4 !text-[#CFEF54] !border-[#CFEF54]/20">Our Process</h3>
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-10">
              <h2 className="section-ti !text-white">
                From Paddy to<br />
                <span style={{ color: "#CFEF54" }}>Final Pack</span>
              </h2>
              <p className="subpage-body leading-relaxed max-w-xl" style={{ color: "rgba(255,255,255,0.85)" }}>
                Step through each stage of our rice processing journey — from paddy procurement to final dispatch.
              </p>
            </div>
          </AnimateIn>
          <AnimateIn direction="up" delay={100}>
            <ProcessJourney />
          </AnimateIn>
          <AnimateIn direction="up" delay={150}>
            <div className="mt-10 grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="p-7 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="w-8 h-[2px] rounded-full mb-4" style={{ backgroundColor: "#CFEF54" }} />
                <p className="subpage-card-description leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>
                  Our quality control process begins with paddy procurement and continues through cleaning, drying, milling, polishing, colour sorting and packaging. Checks at key stages help us identify quality issues and maintain consistency throughout production.
                </p>
              </div>
              <div className="p-7 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="w-8 h-[2px] rounded-full mb-4" style={{ backgroundColor: "#CFEF54" }} />
                <p className="subpage-card-description leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>
                  Our trained team uses appropriate testing methods and modern equipment to assess product quality. Before dispatch, finished rice is checked against relevant product specifications and customer requirements. We adopt suitable storage and hygienic packing practices to protect rice quality until it reaches our customers.
                </p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      <AccreditationSection />
    </main>
  );
}
