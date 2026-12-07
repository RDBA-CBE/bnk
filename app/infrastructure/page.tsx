"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";
import AnimateIn from "@/components/AnimateIn";

const processSteps = [
  { num: "01", title: "Paddy Selection", desc: "We carefully select paddy to establish the foundation for the processing stages that follow for quality rice.", img: "/bkn/subpage/Paddy%20Selection.webp" },
  { num: "02", title: "Rice Ageing", desc: "The grains are carefully aged under suitable conditions to ensure optimal flavour & texture.", img: "/bkn/subpage/Rice%20Ageing.webp" },
  { num: "03", title: "Cleaning & Drying", desc: "Paddy is cleaned and dried to prepare it for processing. Proper moisture control and storage practices help maintain grain quality.", img: "/bkn/subpage/Cleaning%20%26%20Drying.webp" },
  { num: "04", title: "Milling & Processing", desc: "Modern milling equipment removes the husk and separates the grains as part of the rice-processing process.", img: "/bkn/subpage/Milling%20%26%20Processing.webp" },
  { num: "05", title: "Polishing", desc: "Advanced polishing equipment helps give the rice a clean, uniform finish valued by our customers.", img: "/bkn/subpage/polish.webp" },
  { num: "06", title: "Grading & Colour Sorting", desc: "Buhler Z+ Series Sortex machines help identify and remove discoloured grains and unwanted impurities, supporting uniform appearance and batch consistency.", img: "/bkn/subpage/sortex.webp" },
  { num: "07", title: "Quality Inspection", desc: "Quality checks are carried out by experienced personnel to assess product quality and consistency before the rice moves to the next stage.", img: "/bkn/subpage/qty.webp" },
  { num: "08", title: "Packaging", desc: "Rice is packed using modern packing systems, with packaging options customized to product specifications and customer requirements.", img: "/bkn/subpage/p1.webp" },
];

const units = [
  {
    num: "01", name: "Unit 1", badge: "100% EOU", location: "Puducherry", type: "Fully Automated",
    desc: "Our 100% Export Oriented Unit integrates automated rice milling, parboiling, processing and packaging. It uses Buhler technology from Germany and PLC systems to support efficient and consistent operations, along with captive power facilities for production continuity.",
    features: ["Automated rice milling", "Parboiling & processing", "Buhler (Germany) technology", "PLC systems", "Captive power facility", "White, parboiled & brown rice"],
    img: "/bkn/subpage/mill.webp",
  },
  {
    num: "02", name: "Unit 2", badge: "Fully Integrated", location: "Puducherry", type: "Fully Automated",
    desc: "Located in Tamil Nadu, Unit 2 is a fully integrated manufacturing facility with automated systems for rice milling, parboiling, processing and packing operations. Supported by paddy storage, rice-feeder storage and drying infrastructure, the facility allows us to meet different customer requirements.",
    features: ["Automated milling & parboiling", "Processing & packing", "Paddy storage", "Rice-feeder storage", "Drying infrastructure"],
    img: "/bkn/subpage/u2.webp",
  },
  {
    num: "03", name: "Units 3 & 4", badge: "Semi-Automated", location: "Puducherry & Tamil Nadu", type: "Semi-Automated",
    desc: "Units 3 and 4 have semi-automated systems for rice milling, parboiling and processing operations. With supporting storage and drying facilities, these units contribute to our overall production capabilities and operational efficiency.",
    features: ["Semi-automated milling", "Parboiling & processing", "Storage facilities", "Drying infrastructure", "Operational efficiency"],
    img: "/bkn/subpage/u3.webp",
  },
];

const certs = [
  "USFDA Registered Exporter",
  "100% EOU — Non-Basmati Rice",
  "FSSAI Certified",
  "Phytosanitary Certified",
  "ISO-Aligned Processes",
];

const infraSlides = [
  { img: "/bkn/subpage/u1.webp", label: "Unit 1 — Puducherry", badge: "100% EOU" },
  { img: "/bkn/subpage/u2.webp", label: "Unit 2 — Tamil Nadu", badge: "Fully Integrated" },
  { img: "/bkn/subpage/u3.webp", label: "Units 3 & 4", badge: "Semi-Automated" },
];

function InfraHeroSlider() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const next = useCallback(() => setCurrent((c) => (c + 1) % infraSlides.length), []);

  useEffect(() => {
    timerRef.current = setTimeout(next, 3400);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, next]);

  return (
    <div className="relative rounded-2xl overflow-hidden" style={{ height: "clamp(260px,38vw,520px)" }}>
      {infraSlides.map((s, i) => (
        <div key={s.img} className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: current === i ? 1 : 0 }}>
          <img src={s.img} alt={s.label} className="w-full h-full object-cover" />
        </div>
      ))}
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(15,32,19,0.7) 0%, rgba(15,32,19,0.1) 50%, transparent 100%)" }} />
      <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest"
        style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
        <span className="w-1.5 h-1.5 rounded-full bg-[#0C5402] inline-block" />
        {infraSlides[current].badge}
      </div>
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
        <p className="text-white/80 text-[13px] font-medium uppercase tracking-widest">{infraSlides[current].label}</p>
        <div className="flex gap-1.5">
          {infraSlides.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className="transition-all duration-300 rounded-full bg-white/40 hover:bg-white/70"
              style={{ width: current === i ? "20px" : "6px", height: "6px" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProcessSteps() {
  const [active, setActive] = useState(0);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hoveredStepRef = useRef<number | null>(null);
  const focusedStepRef = useRef<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (
            window.matchMedia("(min-width: 1280px)").matches &&
            e.isIntersecting &&
            hoveredStepRef.current === null &&
            focusedStepRef.current === null
          ) {
            const idx = Number((e.target as HTMLElement).dataset.idx);
            setActive(idx);
          }
        });
      },
      { threshold: 0.6 }
    );
    rowRefs.current.forEach((r) => r && observer.observe(r));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-0 items-start">
      {/* Sticky image */}
      <div className="hidden xl:block xl:sticky xl:top-28 pr-16">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
          {processSteps.map((s, i) => (
            <div
              key={s.num}
              className="absolute inset-0 transition-opacity duration-500"
              style={{ opacity: active === i ? 1 : 0 }}
            >
              <Image src={s.img} alt={s.title} fill className="object-cover" sizes="40vw" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,32,19,0.5) 0%, transparent 50%)" }} />
              <div className="absolute bottom-6 left-6">
                <span className="text-[13px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
                  Step {s.num}
                </span>
              </div>
            </div>
          ))}
        </div>
        {/* Buhler callout */}
        <div className="mt-6 rounded-xl p-5 flex gap-4 items-start"
          style={{ backgroundColor: "#F0F7E8", border: "1px solid #C8DFC0" }}>
          <div className="w-9 h-9 rounded-full bg-[#CFEF54] flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#0C5402" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h4 className="text-[16px] font-semibold text-[#0F2013] mb-1">Buhler Z+ Series Sortex</h4>
            <p className="text-[15px] text-[#555] leading-relaxed">Advanced optical sorting that removes discoloured grains and impurities for uniform appearance and batch consistency.</p>
          </div>
        </div>
      </div>

      {/* Steps list */}
      <div className="flex flex-col" onMouseLeave={() => { hoveredStepRef.current = null; }}>
        {processSteps.map((step, i) => (
          <div
            key={step.num}
            ref={(el) => { rowRefs.current[i] = el; }}
            data-idx={i}
            className="group border-b border-[#E0E8D8] last:border-b-0 cursor-default"
            style={{ borderTop: i === 0 ? "1px solid #E0E8D8" : undefined }}
            onMouseEnter={() => {
              hoveredStepRef.current = i;
              setActive(i);
            }}
          >
            <div className="flex gap-6 items-start py-7 px-2 transition-all duration-300"
              style={{ backgroundColor: active === i ? "#F0F7E8" : "transparent" }}>
              <span
                className="text-[13px] font-black tabular-nums shrink-0 mt-1 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300"
                style={{
                  backgroundColor: active === i ? "#CFEF54" : "#E8F0E4",
                  color: "#0C5402",
                }}
              >
                {step.num}
              </span>
              <div className="flex-1">
                <h4 className="mb-1 leading-tight">
                  <button
                    type="button"
                    aria-expanded={active === i}
                    aria-controls={`infrastructure-process-${step.num}`}
                    onClick={() => setActive(i)}
                    onFocus={() => {
                      focusedStepRef.current = i;
                      setActive(i);
                    }}
                    onBlur={() => {
                      if (focusedStepRef.current === i) focusedStepRef.current = null;
                    }}
                    className="flex w-full cursor-pointer items-start justify-between gap-3 text-left"
                  >
                    <span className="flex-1 text-[18px] font-semibold text-[#0F2013] sm:text-[20px]">
                      {step.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[22px] font-light text-[#C0CDB8] transition-transform duration-300"
                      style={{ transform: active === i ? "rotate(45deg)" : "rotate(0deg)" }}
                    >
                      +
                    </span>
                  </button>
                </h4>
                <p
                  id={`infrastructure-process-${step.num}`}
                  aria-hidden={active !== i}
                  className="text-[15px] leading-relaxed text-[#666] overflow-hidden transition-all duration-300"
                  style={{ maxHeight: active === i ? "240px" : "0px", opacity: active === i ? 1 : 0 }}
                >
                  {step.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InfrastructurePage() {
  return (
    <main className="subpage">

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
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
              <span style={{ color: "#0F4D25" }}>Infrastructure</span>
            </div>

            <span className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "rgba(15,77,37,0.08)", color: "#0F4D25", border: "1px solid rgba(15,77,37,0.2)" }}>
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#0F4D25" }} />
              Infrastructure
            </span>

            <h1 className="hero-title banner-title text-[#111] leading-tight">
              Built for Scale.{" "}
              <span style={{ color: "#0F4D25" }}>Built for Supply.</span>
            </h1>

            <p className="hero-desc text-[#111] text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed max-w-xl">
              Since 1984, BNK Group has continued to strengthen its manufacturing capabilities through experience, integrated operations and modern rice-processing technology.
            </p>

            <div className="hero-stat flex flex-wrap gap-6 sm:gap-10 mt-2 pt-6 border-t border-white/10">
              {[
                { num: "2", label: "Integrated Units" },
                { num: "16 MT/Hr", label: "Combined Capacity" },
                { num: "42+", label: "Years of Expertise" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="text-[28px] sm:text-[32px] font-semibold leading-none" style={{ color: "#0F4D25" }}>{s.num}</span>
                  <span className="text-[13px] font-semibold uppercase tracking-wider text-[#4A544A]">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-1">
              <Link href="#units" className="btn-primary inline-flex items-center gap-2">
                View Our Units <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 text-[#0F2013] hover:text-[#0F4D25] transition-colors text-[17px] font-semibold">
                Enquire About Supply <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT — hero slider */}
          <div className="relative xl:flex-1 w-full xl:w-auto">
            <div className="absolute -inset-3 rounded-2xl opacity-20 pointer-events-none"
              style={{ border: "1px solid #CFEF54" }} />
            <InfraHeroSlider />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[40px] overflow-hidden">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-full" fill="white">
            <path d="M0,40 C360,0 1080,0 1440,40 L1440,40 L0,40 Z" />
          </svg>
        </div>
      </section>

      {/* Stats strip */}
      <section className="w-full bg-white border-b border-[#D0D3C0]">
        <div className="section-wid">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              { value: "2", label: "Integrated Units" },
              { value: "16 MT/Hr", label: "Combined Capacity" },
              { value: "42+", label: "Years of Expertise" },
              { value: "100%", label: "Export Oriented Unit" },
            ].map((s, i) => (
              <AnimateIn key={s.label} direction="up" delay={i * 80}>
                <div className={`flex flex-col gap-2 py-10 px-6 text-center ${
                  i === 0 ? "border-r border-[#D0D3C0]" :
                  i === 1 ? "md:border-r border-[#D0D3C0]" :
                  i === 2 ? "border-r border-[#D0D3C0]" : ""
                }`}>
                  <span className="stat-num">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="w-full bg-[#F8FFF7] section-pad">
        <div className="section-wid">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-20 items-center">
            <AnimateIn direction="left">
              <div className="flex flex-col gap-6">
                <h3 className="section-label">Our Infrastructure</h3>
                <h2 className="section-ti">
                  Integrated Facilities.<br />
                  <span className="text-green">Consistent Output.</span>
                </h2>
                <p className="leading-relaxed">
                  With manufacturing units across Puducherry and Tamil Nadu, our infrastructure supports the journey from carefully selected paddy to finished rice.
                </p>
                <p className="leading-relaxed">
                  Our facilities use modern machinery and automated or semi-automated systems for rice processing, inspection and quality control. We also manage paddy sourcing, storage, and transportation from key procurement centres, including areas near the Cauvery Delta.
                </p>
                <div className="flex flex-col gap-3 mt-2">
                  {["2 integrated processing units", "16 MT/hr combined capacity", "42 years of industry expertise"].map((item) => (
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
              </div>
            </AnimateIn>
            <AnimateIn direction="right">
              <div className="relative rounded-xl overflow-hidden">
                <img src="/bkn/subpage/u3.webp" alt="BNK rice processing facility" className="w-full h-full object-cover rounded-xl" />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── Processing Units ── */}
      <section id="units" className="w-full bg-[#0F2013] overflow-hidden relative darkbg-g">
        {/* dot grid */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

        {/* Section header */}
        <div className="section-wid relative z-10 pt-12 pb-8">
          <AnimateIn direction="up">
            <div className="flex flex-col gap-3">
              <p className="section-label-sec !text-[#CFEF54]">Processing Units</p>
              <h2 className="section-ti !text-white">
                Integrated Facilities.<br />
                <span style={{ color: "#CFEF54" }}>Consistent Output.</span>
              </h2>
            </div>
          </AnimateIn>
        </div>

        {/* Unit panels */}
        <div className="section-wid relative z-10 pb-12">
          {units.map((unit, i) => (
            <AnimateIn key={unit.num} direction={i % 2 === 0 ? "left" : "right"}>
              <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                <div className="flex flex-col xl:flex-row xl:items-start gap-0 py-8 xl:py-10">

                  {/* Col 1: number + badge + meta — fixed width */}
                  <div className="xl:w-[160px] shrink-0 flex xl:flex-col justify-between xl:h-full pr-0 xl:pr-8 pb-5 xl:pb-0"
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", borderRight: "none" }}>
                    <div className="flex xl:flex-col items-center xl:items-start gap-4 xl:gap-0">
                      <span className="block font-black select-none"
                        style={{ fontSize: "clamp(48px, 7vw, 110px)", color: "rgba(207,239,84,0.1)", lineHeight: 0.85 }}>
                        {unit.num}
                      </span>
                      <span className="inline-block xl:mt-4 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                        style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
                        {unit.badge}
                      </span>
                      <div className="flex xl:hidden flex-col gap-0.5 ml-auto">
                        <span className="text-[11px] text-white/40 font-semibold uppercase tracking-widest">{unit.type}</span>
                        <span className="text-[13px] text-white/50">{unit.location}</span>
                      </div>
                    </div>
                    <div className="hidden xl:flex flex-col gap-1 mt-5">
                      <span className="text-[11px] text-white/40 font-semibold uppercase tracking-widest">{unit.type}</span>
                      <span className="text-[14px] text-white/50">{unit.location}</span>
                    </div>
                  </div>

                  {/* Col 2: name + desc + tags */}
                  <div className="flex-1 flex flex-col gap-5 px-0 xl:px-12 pt-5 xl:pt-0 xl:py-0">
                    <div>
                      <h3 className="text-[26px] xl:text-[40px] font-semibold text-white leading-tight mb-3">{unit.name}</h3>
                      <div className="w-10 h-[3px] rounded-full mb-5" style={{ backgroundColor: "#CFEF54" }} />
                      <p className="text-[16px] leading-relaxed" style={{ color: "rgba(255,255,255,0.68)" }}>{unit.desc}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {unit.features.map((f) => (
                        <span key={f} className="text-[12px] font-medium px-3 py-1.5 rounded-full"
                          style={{ background: "rgba(207,239,84,0.08)", color: "#CFEF54", border: "1px solid rgba(207,239,84,0.16)" }}>
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Col 3: image — fixed height, self-contained */}
                  <div className="hidden xl:block xl:w-[260px] shrink-0 ml-10"
                    style={{ borderLeft: "1px solid rgba(255,255,255,0.07)", paddingLeft: "40px" }}>
                    <div className="relative rounded-xl overflow-hidden" style={{ height: "200px" }}>
                      <img
                        src={unit.img}
                        alt={unit.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0"
                        style={{ background: "linear-gradient(to top, rgba(15,32,19,0.45) 0%, transparent 60%)" }} />
                    </div>
                  </div>

                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* ── Process — editorial accordion ── */}
      <section className="w-full bg-[#F7F9F4] section-pad">
        <div className="section-wid">
          <AnimateIn direction="up">
            <div className="flex flex-col gap-3 mb-10">
              <h3 className="section-label">Our Process</h3>
              <h2 className="section-ti">
                Eight Steps to<br />
                <span className="text-green">Export-Ready Rice.</span>
              </h2>
              <p className="leading-relaxed max-w-2xl text-[#555]">
                Our world-class infrastructure, careful handling and stringent quality control at every stage help us ensure quality, appearance and consistency of our rice varieties.
              </p>
            </div>
          </AnimateIn>
          <ProcessSteps />
          <div className="mt-10 flex gap-4">
            <Link href="/contact" className="btn-primary">
              Enquire About Supply
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Certifications — dark horizontal strip ── */}
      <section className="w-full section-pad darkbg-g darkbg-g-cta" style={{ backgroundColor: "#0F2013" }}>
        <div className="section-wid">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_2fr] gap-8 xl:gap-20 items-center">
            <AnimateIn direction="left">
              <div className="flex flex-col gap-4">
                <p className="section-label-sec !text-[#CFEF54]">Certifications & Compliance</p>
                <h2 className="section-ti !text-white">
                  Meeting International<br />
                  <span style={{ color: "#CFEF54" }}>Standards.</span>
                </h2>
                <p className="text-[16px] leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                  BNK&apos;s infrastructure and processes are built to comply with international food safety and export regulations.
                </p>
              </div>
            </AnimateIn>

            <div className="flex flex-col gap-0">
              {[
                { cert: "USFDA Registered Exporter", desc: "Approved for export to the United States market" },
                { cert: "100% EOU — Non-Basmati Rice", desc: "Export Oriented Unit status for non-basmati varieties" },
                { cert: "FSSAI Certified", desc: "Compliant with Indian food safety and standards authority" },
                { cert: "Phytosanitary Certified", desc: "All shipments accompanied by phytosanitary certificates" },
                { cert: "ISO-Aligned Processes", desc: "Quality management systems aligned with ISO standards" },
              ].map((item, i) => (
                <AnimateIn key={item.cert} direction="right" delay={i * 60}>
                  <div
                    className="flex items-center gap-5 py-5 border-b"
                    style={{ borderColor: "rgba(255,255,255,0.07)" }}
                  >
                    <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "#CFEF54" }}>
                      <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
                        <path d="M5 12l4 4 8-8" stroke="#0C5402" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="flex-1 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-1">
                      <span className="text-[17px] font-semibold text-white">{item.cert}</span>
                      <span className="text-[15px]" style={{ color: "rgba(255,255,255,0.45)" }}>{item.desc}</span>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
