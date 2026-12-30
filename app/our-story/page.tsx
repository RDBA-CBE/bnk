"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Wheat, Star, Package, Truck, Users, BadgeDollarSign, ShieldCheck, TrendingUp, Lightbulb, HeartHandshake, Handshake, Leaf, Building2, Factory, MapPin, Warehouse, Cog, Zap, Award, Globe } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";

const whyChoose = [
  {
    icon: Wheat,
    number: "01",
    title: "High-Quality Grain",
    desc: "Carefully selected paddy and consistent processing to preserve the quality and integrity of every grain.",
  },
  {
    icon: Star,
    number: "02",
    title: "Distinctive Aroma & Taste",
    desc: "Rice with natural characteristics, flavour, and consistency that customers across global markets value.",
  },
  {
    icon: BadgeDollarSign,
    number: "03",
    title: "Competitive Pricing",
    desc: "Transparent pricing that balances quality and value to meet diverse business requirements.",
  },
  {
    icon: Package,
    number: "04",
    title: "Thoughtful Packaging",
    desc: "Packaging that protects product quality and supports different markets, with eco-friendly options where available.",
  },
  {
    icon: Truck,
    number: "05",
    title: "Dependable Delivery",
    desc: "Timely delivery and efficient coordination to support our customers' supply requirements.",
  },
  {
    icon: Users,
    number: "06",
    title: "Customer-Centric Approach",
    desc: "Lasting partnerships built on clear communication, reliable service, and a commitment to satisfaction.",
  },
];

const values = [
  { icon: ShieldCheck,   title: "Consistent Quality",       desc: "Maintain consistent quality throughout the production process." },
  { icon: TrendingUp,    title: "Continuous Improvement",    desc: "Learn from experience and continuously improve what we do." },
  { icon: Lightbulb,     title: "Innovation & Collaboration",desc: "Encourage ideas, enterprise, collaboration and technological progress." },
  { icon: HeartHandshake,title: "Responsibility",            desc: "Act responsibly and honour our commitments." },
  { icon: Handshake,     title: "Lasting Relationships",     desc: "Build lasting relationships through quality, service and trust." },
  { icon: Leaf,          title: "Responsible Growth",        desc: "Adopt responsible business practices as we grow across markets." },
];

const milestones = [
  { year: "1984", heading: "The Beginning", desc: "Our journey began as a small rice trading business in Puducherry, with a vision to bring quality rice to Indian consumers and offer varieties distinguished by their quality.", icon: Wheat },
  { year: "1985–1986", heading: "First Leased Mill", desc: "Rice processing was initially outsourced. To gain greater control over quality and consistency, we took a rice mill on lease in Cuddalore — an important step towards building our own processing expertise.", icon: Handshake },
  { year: "1987", heading: "Expanding Operations", desc: "We took two rice mills on lease in Puducherry, strengthening our understanding of rice processing and laying the groundwork for future growth.", icon: TrendingUp },
  { year: "1991–1996", heading: "Our Own Plant", desc: "We moved from trading and leased operations to establishing our own rice-processing plant in Puducherry — a defining chapter that helped build recognition for the BNK name.", icon: Factory },
  { year: "1997", heading: "Unit 2 Established", desc: "We established BNK Modern Rice Mill (P) Ltd. (Unit 2) at Abishegapakkam near Puducherry, expanding production capabilities to serve local markets and Kerala.", icon: Building2 },
  { year: "1998", heading: "Tamil Nadu Expansion", desc: "We acquired another rice-processing plant at Pudukkadai village in Cuddalore district, Tamil Nadu, helping us serve the diverse rice preferences of customers across Tamil Nadu.", icon: MapPin },
  { year: "1999", heading: "Export Milestone", desc: "Unit 1 received government recognition for non-Basmati rice exports — a significant step in BNK Group's development as an export-focused business.", icon: ShieldCheck },
  { year: "2005", heading: "Unit 3 Launched", desc: "We established Unit 3 at Abishegapakkam near Puducherry, strengthening our manufacturing capabilities and supporting our growing presence in domestic and Gulf markets.", icon: Warehouse },
  { year: "2007", heading: "Automation Upgrade", desc: "Unit 2 was upgraded with imported technology and fully automated manufacturing systems for processing Sona Masoori rice, strengthening our ability to serve domestic and international markets.", icon: Cog },
  { year: "2009", heading: "Capacity & Energy", desc: "Unit 1's capacity expanded from 3 MT/hr to 8 MT/hr with a Buhler (Germany) 8 TPH fully automated integrated milling system. A 0.5 MW power-generation plant was established, and Unit 1 received state-level recognition for energy conservation (2008).", icon: Zap },
  { year: "2010", heading: "People & Recognition", desc: "We developed three multi-storey residential buildings (14,000 sq. ft.) for employee welfare. Unit 1 received state-level energy conservation recognition for 2009, and we registered a new brand for domestic and export markets.", icon: Award },
  { year: "2011", heading: "Resilience Tested", desc: "Our Founder and Chairman, Mr. B. Navakumar, was awarded a doctorate by an Italian university. In December 2011, Cyclone Thane severely affected operations — through team dedication, normal operations were restored over six months.", icon: HeartHandshake },
  { year: "2012", heading: "Export House Status", desc: "Unit 1 received 'Export House' recognition from the Government of India. BNK Group also began extending its business interests into agricultural commodities.", icon: Globe },
];

function MilestoneCard({
  milestone,
  className,
}: {
  milestone: (typeof milestones)[number];
  className: string;
}) {
  const Icon = milestone.icon;

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-3">
        <YearBadge year={milestone.year} />
        <span aria-hidden="true" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#CFEF54]/40">
          <Icon className="h-5 w-5 text-[#0C5402]" strokeWidth={1.8} />
        </span>
      </div>
      <p className="subpage-h5 text-[#0F2013] mt-2 mb-1">{milestone.heading}</p>
      <p className="subpage-card-description leading-relaxed text-[#444] text-[16px]">{milestone.desc}</p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MILESTONE TIMELINE
───────────────────────────────────────────── */
function MilestonesTimeline() {
  const lineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate the progress line as user scrolls
    const line = lineRef.current;
    const container = containerRef.current;
    if (!line || !container) return;

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const windowH = window.innerHeight;
      const total = rect.height;
      const scrolled = Math.max(0, windowH - rect.top);
      const pct = Math.min(100, (scrolled / (total + windowH)) * 180);
      line.style.height = `${pct}%`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Stagger-animate each row when it enters viewport
    const rows = containerRef.current?.querySelectorAll<HTMLElement>(".ms-row");
    if (!rows) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("ms-row-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    rows.forEach((r) => observer.observe(r));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative pl-8 xl:pl-0">
      {/* ── Vertical track ── */}
      <div className="absolute left-[11px] xl:left-1/2 top-0 bottom-0 w-[2px] bg-[#D8EDD0] xl:-translate-x-1/2" />
      {/* ── Animated fill line ── */}
      <div
        ref={lineRef}
        className="absolute left-[11px] xl:left-1/2 top-0 w-[2px] bg-green xl:-translate-x-1/2 transition-[height] duration-300"
        style={{ height: "0%" }}
      />

      <div className="flex flex-col">
        {milestones.map((m, i) => {
          const isLeft = i % 2 === 0;
          return (
            <div
              key={m.year}
              className={`ms-row relative flex xl:grid xl:grid-cols-[1fr_80px_1fr] items-start xl:items-center gap-4 xl:gap-0 pb-8 xl:pb-10`}
              style={{ "--ms-delay": `${i * 60}ms` } as React.CSSProperties}
            >
              {/* LEFT slot — desktop only */}
              <div className={`hidden xl:flex justify-end ${isLeft ? "" : "invisible"}`}>
                {isLeft && (
                  <MilestoneCard
                    milestone={m}
                    className="ms-card-left bg-white rounded-xl p-6 border border-[#E0E8D8] shadow-sm max-w-[420px] w-full"
                  />
                )}
              </div>

              {/* Centre dot */}
              <div className="flex justify-center items-center shrink-0">
                <div className="ms-dot relative z-10 w-6 h-6 rounded-full border-[3px] border-white shadow-md flex items-center justify-center"
                  style={{ backgroundColor: "#0C5402" }}>
                  <div className="w-2 h-2 rounded-full bg-[#CFEF54]" />
                </div>
              </div>

              {/* RIGHT slot — desktop only */}
              <div className={`hidden xl:flex justify-start ${!isLeft ? "" : "invisible"}`}>
                {!isLeft && (
                  <MilestoneCard
                    milestone={m}
                    className="ms-card-right bg-white rounded-xl p-6 border border-[#E0E8D8] shadow-sm max-w-[420px] w-full"
                  />
                )}
              </div>

              {/* Mobile card */}
              <div className="xl:hidden flex-1 min-w-0">
                <MilestoneCard
                  milestone={m}
                  className="bg-white rounded-xl p-5 border border-[#E0E8D8] shadow-sm"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function YearBadge({ year }: { year: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
      style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#0C5402] inline-block" />
      {year}
    </span>
  );
}

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
export default function OurStoryPage() {
  return (
    <main className="subpage">

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section className="subpage-hero relative w-full overflow-hidden" style={{ backgroundColor: "#F1FFF1", minHeight: "clamp(480px,54vw,700px)" }}>

        {/* Dot-grid texture */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: "radial-gradient(circle, #0F4D25 1px, transparent 1px)", backgroundSize: "22px 22px" }} />

        {/* Radial glow top-left */}
        <div aria-hidden className="pointer-events-none absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full opacity-[0.12]"
          style={{ background: "radial-gradient(circle, #0F4D25 0%, transparent 65%)" }} />

        <div className="section-wid relative z-10 flex flex-col xl:flex-row items-center gap-10 xl:gap-0"
          style={{ paddingTop: "clamp(3rem,6vw,5.5rem)", paddingBottom: "clamp(3rem,6vw,5.5rem)" }}>

          {/* ── LEFT: text ── */}
          <div className="flex flex-col gap-5 xl:w-[52%] xl:pr-16 shrink-0">

            {/* Breadcrumb */}
            <div className="hero-breadcrumb flex items-center gap-2 text-[#4A544A] text-[14px] font-medium">
              <Link href="/" className="hover:text-[#0F4D25] transition-colors">Home</Link>
              <span>/</span>
              <span style={{ color: "#0F4D25" }}>Our Story</span>
            </div>

            {/* Label pill */}
            <span className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "rgba(15,77,37,0.08)", color: "#0F4D25", border: "1px solid rgba(15,77,37,0.2)" }}>
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#0F4D25" }} />
              Our Story
            </span>

            {/* Headline */}
            <h1 className="hero-title banner-title text-[#111] leading-tight">
              Four Decades of Rice.{" "}
              <span style={{ color: "#0F4D25" }}>One Global Journey</span>
            </h1>

            {/* Description */}
            <p className="hero-desc text-[#111] leading-relaxed max-w-xl">
              Established in 1984, BNK Group is a fully integrated rice processing company specialising in non-Basmati rice — combining decades of expertise with modern manufacturing technology to serve global markets.
            </p>

            {/* Stats row */}
            <div className="hero-stat flex flex-wrap gap-6 sm:gap-10 mt-2 pt-6 border-t border-white/10">
              {[
                { num: "40+", label: "Years of Expertise" },
                { num: "100%", label: "Export Oriented" },
                { num: "8 MT/Hr", label: "Processing Capacity" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="stat-num !text-[#0F4D25] !text-[28px] sm:!text-[32px] leading-none">{s.num}</span>
                  <span className="subpage-caption text-[#4A544A]">{s.label}</span>
                </div>
              ))}
            </div>

            {/* CTA row */}
            <div className="flex flex-wrap gap-4 mt-1">
              <Link href="/our-products" className="btn-primary inline-flex items-center gap-2">
                Explore Products <ArrowRight className="w-4 h-4" />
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

          {/* ── RIGHT: image frame ── */}
          <div className="relative xl:flex-1 w-full xl:w-auto">
            {/* Outer decorative border */}
            <div className="absolute -inset-3 rounded-2xl opacity-20 pointer-events-none"
              style={{ border: "1px solid #CFEF54" }} />

            <div className="relative rounded-2xl overflow-hidden"
              style={{ height: "clamp(260px,38vw,520px)" }}>
              <img
                src="/bkn/subpage/sub-banner03.webp"
                alt="BNK rice processing facility"
                className="w-full h-full object-cover"
              />
              {/* Dark gradient bottom */}
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(15,32,19,0.7) 0%, rgba(15,32,19,0.1) 50%, transparent 100%)" }} />
              {/* Corner badge */}
              <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C5402] inline-block" />
                Est. 1984
              </div>

              {/* Bottom caption */}
              <div className="absolute bottom-4 left-4 right-4">
                <p className="subpage-caption text-white/80 font-medium">Puducherry, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 h-[40px] overflow-hidden">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-full" fill="white">
            <path d="M0,40 C360,0 1080,0 1440,40 L1440,40 L0,40 Z" />
          </svg>
        </div>
      </section>

      {/* ── About Us ── */}
      <section className="w-full bg-white section-pad">
        <div className="section-wid">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-20 items-center">
            <AnimateIn direction="left">
              <div className="flex flex-col gap-6">
                <h3 className="section-label">About Us</h3>
                <h2 className="section-ti">
                  Integrated. Export-Focused.<br />
                  <span className="text-green">Globally Trusted</span>
                </h2>
                <p className="subpage-body leading-relaxed">
                  BNK Group is an <strong className="text-green">export-focused rice manufacturer</strong> specialising in non-Basmati rice. Combining decades of industry expertise with modern manufacturing technology, we serve diverse customer requirements across global markets.
                </p>
                <p className="subpage-body leading-relaxed">
                  From paddy selection to processing, quality control and packaging, every step reflects our commitment to quality, consistency and customer satisfaction.
                </p>
                <div className="flex flex-wrap gap-4 mt-2">
                  <Link href="/our-products" className="btn-primary">
                    Explore Our Products <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="/contact" className="btn-sec !text-black !font-[600] inline-flex items-center gap-2">
                    Get in Touch <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn direction="right">
              <div className="relative rounded-xl overflow-hidden">
                <img src="/bkn/subpage/b2.webp" alt="BNK rice processing facility" className="w-full h-full object-cover rounded-xl" />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <section className="w-full bg-white border-t border-b border-[#D0D3C0]">
        <div className="section-wid">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              { num: "40+", label: "Years of Expertise" },
              { num: "100%", label: "Export Oriented Unit" },
              { num: "8 MT/Hr", label: "Processing Capacity" },
              { num: "4", label: "Continents Served" },
            ].map((stat, i) => (
              <AnimateIn key={stat.label} direction="up" delay={i * 80}>
                <div className={`flex flex-col gap-2 py-10 px-6 text-center ${
                  i === 0 ? "border-r border-[#D0D3C0]" :
                  i === 1 ? "md:border-r border-[#D0D3C0]" :
                  i === 2 ? "border-r border-[#D0D3C0]" : ""
                }`}>
                  <span className="stat-num">{stat.num}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Story Narrative ── */}
      <section className="w-full bg-[#F8FFF7] section-pad">
        <div className="section-wid">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-20 items-center">
            <AnimateIn direction="left">
              <div className="relative rounded-xl overflow-hidden min-h-[360px]">
                <img src="/bkn/subpage/Paddy%20Selection.webp" alt="Paddy being selected for quality" className="w-full h-full object-cover rounded-xl" />
              </div>
            </AnimateIn>
            <AnimateIn direction="right">
              <div className="flex flex-col gap-6">
                <h3 className="section-label">Our Story</h3>
                <h2 className="section-ti">
                  From a Small Trade<br />
                  <span className="text-green">to a Global Presence</span>
                </h2>
                <p className="subpage-body leading-relaxed">
                  Our journey began in <strong className="text-green">1984</strong> as a small rice-trading business in Puducherry, driven by a simple ambition: to bring quality rice to more customers and build a business founded on trust.
                </p>
                <p className="subpage-body leading-relaxed">
                  Over the years, we invested in processing infrastructure, modern milling technology and integrated operations. With facilities across Puducherry and Tamil Nadu, we focus on careful grain selection, efficient processing and stringent quality control.
                </p>
                <p className="subpage-body leading-relaxed">
                  Today, BNK Foods serves a diverse international customer base across <strong>North America, Europe, the Gulf region and Asia</strong> — our founding principle unchanged: quality rice, meaningful value, relationships built on trust.
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          WHY CHOOSE BNK — visual icon grid
      ══════════════════════════════════════════ */}
      <section className="w-full bg-[#FAF7E9] section-pad">
        <div className="section-wid">
          <AnimateIn direction="up">
            <div className="flex flex-col gap-3 mb-10">
              <h3 className="section-label">Why Choose BNK Foods</h3>
              <h2 className="section-ti max-w-2xl">
                From Grain to Global.<br />
                <span className="text-green">Value at Every Step</span>
              </h2>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-0 border border-[#E8EFE0] rounded-2xl overflow-hidden">
            {whyChoose.map((item, i) => {
              const Icon = item.icon;
              const borderRight = [0, 1, 3, 4].includes(i) ? "xl:border-r" : "";
              const borderBottom = i < 3 ? "border-b" : "";
              return (
                <AnimateIn key={item.title} direction="up" delay={i * 70}>
                  <div className={`why-card group relative flex flex-col gap-4 p-8 bg-white hover:bg-[#F4FBF0] transition-colors duration-300 ${borderRight} ${borderBottom} border-[#E8EFE0]`}>
                    {/* Large faded number */}
                    <span
                      className="absolute top-4 right-5 text-[64px] font-black leading-none select-none pointer-events-none transition-opacity duration-300"
                      style={{ color: "#0C5402", opacity: 0.05 }}
                    >
                      {item.number}
                    </span>

                    {/* Icon circle */}
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: "#CFEF54" }}
                    >
                      <Icon className="w-7 h-7" style={{ color: "#0C5402" }} />
                    </div>

                    <h4 className="subpage-h4">{item.title}</h4>
                    <p className="subpage-card-description leading-relaxed text-[#555]">{item.desc}</p>

                    {/* Bottom accent line on hover */}
                    <div
                      className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-400 rounded-b-sm"
                      style={{ backgroundColor: "#CFEF54" }}
                    />
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          VISION, MISSION & VALUES — redesigned
      ══════════════════════════════════════════ */}
      <section className="w-full section-pad bg-[#0C5402] overflow-hidden relative">
        {/* Subtle radial glow */}
        <div className="pointer-events-none absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #CFEF54 0%, transparent 70%)" }} />

        <div className="section-wid relative z-10">
          <AnimateIn direction="up">
            <div className="flex flex-col gap-3 mb-10">
              <p className="section-label-sec !text-[#CFEF54]">Vision & Mission</p>
              <h2 className="section-ti !text-white">
                Guided by Purpose.<br />
                <span style={{ color: "#CFEF54" }}>Driven by Values</span>
              </h2>
            </div>
          </AnimateIn>

          {/* Vision + Mission — side by side */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-10">
            {[
              {
                tag: "Vision",
                headline: "Where We're Headed",
                body: "To make BNK Foods a globally trusted name — delivering quality rice through continuous innovation, advanced technology and a commitment to excellent service and affordable value.",
                bullets: null as string[] | null,
              },
              {
                tag: "Mission",
                headline: "How We Get There",
                body: null as string | null,
                bullets: [
                  "Deliver quality Indian rice through careful raw material selection and modern processing.",
                  "Drive continuous improvement across all operations.",
                  "Provide customer-focused service at every stage.",
                  "Strengthen manufacturing capabilities to meet evolving market needs.",
                  "Build lasting global partnerships without compromising on quality.",
                ],
              },
            ].map((card, i) => (
              <AnimateIn key={card.tag} direction={i === 0 ? "left" : "right"}>
                <div className="relative rounded-2xl p-8 xl:p-10 h-full overflow-hidden flex flex-col gap-5"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)" }}>
                  <span className="inline-block text-[12px] font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit"
                    style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
                    {card.tag}
                  </span>
                  <h3 className="subpage-h3 !text-white">{card.headline}</h3>
                  {card.body && <p className="subpage-card-description subpage-body text-white/85 leading-relaxed flex-1">{card.body}</p>}
                  {card.bullets && (
                    <ul className="flex flex-col gap-3 flex-1">
                      {card.bullets.map((b) => (
                        <li key={b} className="flex gap-3 items-start">
                          <span className="mt-[7px] w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: "#CFEF54" }} />
                          <span className="subpage-card-description subpage-body text-white/85 leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <span className="absolute bottom-4 right-6 text-[120px] font-black leading-none text-white/[0.04] select-none">&quot;</span>
                </div>
              </AnimateIn>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════
          VALUES
      ══════════════════════════════════════════ */}
      <section className="w-full section-pad bg-[#0F2013] overflow-hidden relative">
        <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full opacity-[0.08]"
          style={{ background: "radial-gradient(circle, #CFEF54 0%, transparent 65%)" }} />

        <div className="section-wid relative z-10">
          <AnimateIn direction="up">
            <div className="flex flex-col gap-3 mb-10">
              <p className="section-label-sec !text-[#CFEF54]">Our Values</p>
              <h2 className="section-ti !text-white">
                What We<br />
                <span style={{ color: "#CFEF54" }}>Stand For</span>
              </h2>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <AnimateIn key={v.title} direction="up" delay={i * 60}>
                  <div className="group flex flex-col gap-4 p-7 rounded-2xl h-full transition-colors duration-300"
                    style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "rgba(207,239,84,0.08)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}>

                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: "#CFEF54" }}>
                      <Icon className="w-6 h-6" style={{ color: "#0C5402" }} />
                    </div>

                    <h4 className="subpage-h4 !text-white">{v.title}</h4>
                    <p className="subpage-card-description leading-relaxed text-white/80">{v.desc}</p>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          MILESTONES — animated vertical timeline
      ══════════════════════════════════════════ */}
      <section className="w-full bg-white section-pad our-story-milestones">
        <div className="section-wid">
          <AnimateIn direction="up">
            <div className="relative mb-10 flex flex-col gap-3">
              <h3 className="section-label flex items-center gap-2">
                <span aria-hidden="true" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#CFEF54]/40">
                  <Wheat className="h-5 w-5 text-green" strokeWidth={2} />
                </span>
                <span>Major Milestones</span>
              </h3>
              <h2 className="section-ti max-w-2xl">
                A Journey Built<br />
                <span className="text-green">Milestone by Milestone</span>
              </h2>
            </div>
          </AnimateIn>
          <MilestonesTimeline />
        </div>
      </section>

    </main>
  );
}
