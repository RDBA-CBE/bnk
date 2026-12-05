"use client";

import Link from "next/link";
import { ArrowRight, FlaskConical, Microscope, Sparkles } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import AnimateIn from "@/components/AnimateIn";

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
            className="flex-1 min-w-[120px] py-4 px-3 sm:px-5 text-[15px] sm:text-[17px] font-semibold transition-all duration-200 relative whitespace-nowrap flex items-center justify-center gap-2"
            style={{ color: active === i ? "#0C5402" : "#888", backgroundColor: active === i ? "#F8FFF7" : "transparent" }}
          >
            <span style={{ color: active === i ? "#0C5402" : "#aaa" }}>{c.icon}</span>
            {c.title}
            {active === i && <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-full" style={{ backgroundColor: "#CFEF54" }} />}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-0 rounded-b-2xl overflow-hidden border border-t-0 border-[#E0E8D8]">
        {/* Left: dark panel */}
        <div className="flex flex-col justify-center p-8 sm:p-10 xl:p-12 gap-6"
          style={{ background: "linear-gradient(135deg, #0F2013 0%, #0C5402 100%)" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
            {cat.icon}
          </div>
          <div>
            <h3 className="text-[22px] font-semibold text-white mb-2">{cat.title}</h3>
            <p className="text-[16px] leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>{cat.desc}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-2">
            {cat.items.map((item) => (
              <div key={item.name} className="px-4 py-3 rounded-xl text-[13px] font-semibold"
                style={{ backgroundColor: "rgba(207,239,84,0.1)", color: "#CFEF54", border: "1px solid rgba(207,239,84,0.18)" }}>
                {item.name}
              </div>
            ))}
          </div>
        </div>

        {/* Right: items list */}
        <div className="flex flex-col justify-center p-6 sm:p-8 xl:p-10 gap-0 bg-[#F8FFF7]">
          {cat.items.map((item) => (
            <div key={item.name} className="flex gap-4 py-5 border-b border-[#E0E8D8] last:border-0 items-start">
              <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: "#CFEF54" }}>
                <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3">
                  <path d="M5 12l4 4 8-8" stroke="#0C5402" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <span className="block text-[17px] font-semibold text-[#0F2013]">{item.name}</span>
                <span className="block text-[15px] text-[#555] mt-1 leading-relaxed">{item.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProcessJourney() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const INTERVAL = 3500;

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
    <div className="flex flex-col gap-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex flex-col rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
        {processStages.map((stage, i) => {
          const isOpen = active === i;
          const isDone = i < active;
          return (
            <div key={stage.num} className="border-b last:border-b-0" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
              <button onClick={() => goTo(i)} className="w-full text-left transition-colors duration-300"
                style={{ backgroundColor: isOpen ? "#0C5402" : isDone ? "#0a1f0e" : "#0F2013" }}>
                <div className="flex items-center gap-5 xl:gap-8 px-6 xl:px-10 py-4 xl:py-5">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-bold text-[13px] transition-all duration-300"
                    style={{
                      backgroundColor: isOpen ? "#CFEF54" : isDone ? "#0C5402" : "rgba(255,255,255,0.07)",
                      border: !isOpen && !isDone ? "1px solid rgba(255,255,255,0.12)" : "none",
                    }}>
                    {isDone
                      ? <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4"><path d="M5 12l4 4 8-8" stroke="#CFEF54" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      : <span style={{ color: isOpen ? "#0C5402" : "rgba(255,255,255,0.35)" }}>{stage.num}</span>
                    }
                  </div>
                  <div className="flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-widest block mb-0.5"
                      style={{ color: isOpen ? "#CFEF54" : "rgba(255,255,255,0.25)" }}>Step {stage.num}</span>
                    <h3 className="text-[17px] xl:text-[20px] font-semibold text-white leading-tight">{stage.title}</h3>
                  </div>
                  <span className="hidden xl:block font-black select-none shrink-0"
                    style={{ fontSize: "clamp(28px,3.5vw,48px)", color: isOpen ? "rgba(207,239,84,0.18)" : "rgba(255,255,255,0.03)", lineHeight: 1 }}>
                    {stage.num}
                  </span>
                  {!isOpen && (
                    <div className="hidden xl:block w-12 h-12 rounded-lg overflow-hidden shrink-0">
                      <img src={stage.img} alt={stage.title} className="w-full h-full object-cover" style={{ opacity: isDone ? 0.5 : 0.25 }} />
                    </div>
                  )}
                </div>
                {isOpen && !paused && (
                  <div className="h-[2px] w-full" style={{ backgroundColor: "rgba(207,239,84,0.15)" }}>
                    <div className="h-full rounded-full" style={{ backgroundColor: "#CFEF54", animation: `heroProgress ${INTERVAL}ms linear forwards` }} />
                  </div>
                )}
              </button>
              <div className="overflow-hidden transition-all duration-500" style={{ maxHeight: isOpen ? "none" : 0 }}>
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
                      <span className="text-[12px]" style={{ color: "rgba(255,255,255,0.25)" }}>{i + 1} / {processStages.length}</span>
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
    </div>
  );
}

export default function QualityPage() {
  return (
    <main className="subpage">

      {/* ── HERO ── */}
      <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#0F2013", minHeight: "clamp(480px,54vw,700px)" }}>
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div aria-hidden className="pointer-events-none absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full opacity-[0.10]"
          style={{ background: "radial-gradient(circle, #CFEF54 0%, transparent 65%)" }} />

        <div className="section-wid relative z-10 flex flex-col xl:flex-row items-center gap-10 xl:gap-0"
          style={{ paddingTop: "clamp(3rem,6vw,5.5rem)", paddingBottom: "clamp(3rem,6vw,5.5rem)" }}>

          {/* LEFT */}
          <div className="flex flex-col gap-5 xl:w-[52%] xl:pr-16 shrink-0">
            <div className="hero-breadcrumb flex items-center gap-2 text-white/40 text-[14px] font-medium">
              <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
              <span>/</span>
              <span style={{ color: "#CFEF54" }}>Quality</span>
            </div>

            <span className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "rgba(207,239,84,0.12)", color: "#CFEF54", border: "1px solid rgba(207,239,84,0.25)" }}>
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#CFEF54" }} />
              Quality
            </span>

            <h1 className="hero-title banner-title !text-white leading-tight">
              Quality in<br />
              <span style={{ color: "#CFEF54" }}>Every Grain.</span>
            </h1>

            <p className="hero-desc text-white/65 text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed max-w-xl">
              At BNK Foods, quality is built into every stage of rice processing, from paddy selection to final packaging. Our quality control processes focus on grain quality, appearance, moisture and consistency.
            </p>

            <div className="hero-stat flex flex-wrap gap-6 sm:gap-10 mt-2 pt-6 border-t border-white/10">
              {[
                { num: "7", label: "Process Stages" },
                { num: "3", label: "Testing Categories" },
                { num: "100%", label: "Export Oriented" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="text-[28px] sm:text-[32px] font-semibold leading-none" style={{ color: "#CFEF54" }}>{s.num}</span>
                  <span className="text-[13px] font-semibold uppercase tracking-wider text-white/50">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-1">
              <Link href="#testing" className="btn-primary inline-flex items-center gap-2">
                Explore Testing <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="#process" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-[17px] font-semibold">
                Our Process <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative xl:flex-1 w-full xl:w-auto">
            <div className="absolute -inset-3 rounded-2xl opacity-20 pointer-events-none" style={{ border: "1px solid #CFEF54" }} />
            <div className="relative rounded-2xl overflow-hidden" style={{ height: "clamp(260px,38vw,520px)" }}>
              <img src="/bkn/subpage/qty.webp" alt="BNK quality inspection" className="w-full h-full object-cover" />
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(15,32,19,0.7) 0%, rgba(15,32,19,0.1) 50%, transparent 100%)" }} />
              <div className="absolute inset-y-0 left-0 w-20 hidden xl:block"
                style={{ background: "linear-gradient(to right, #0F2013, transparent)" }} />
              <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C5402] inline-block" />
                100% EOU
              </div>
              <div className="absolute bottom-4 left-4">
                <p className="text-white/80 text-[13px] font-medium uppercase tracking-widest">Puducherry, India</p>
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
                <img src="/bkn/subpage/sortex.webp" alt="BNK rice quality" className="w-full object-cover rounded-xl" />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── Testing & Inspection ── */}
      <section id="testing" className="w-full bg-[#F8FFF7] section-pad">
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
            <ProcessJourney />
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
