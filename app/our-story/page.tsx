"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Wheat, Star, Package, Truck, Users, BadgeDollarSign } from "lucide-react";
import PageHero from "@/components/PageHeroB";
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
  "Maintain consistent quality throughout the production process.",
  "Learn from experience and continuously improve what we do.",
  "Encourage ideas, enterprise, collaboration and technological progress.",
  "Act responsibly and honour our commitments.",
  "Build lasting relationships through quality, service and trust.",
  "Adopt responsible business practices as we grow across markets.",
];

const milestones = [
  { year: "1984", desc: "Our journey began as a small rice trading business in Puducherry, with a vision to bring quality rice to Indian consumers and offer varieties distinguished by their quality." },
  { year: "1985–1986", desc: "Rice processing was initially outsourced. To gain greater control over quality and consistency, we took a rice mill on lease in Cuddalore — an important step towards building our own processing expertise." },
  { year: "1987", desc: "We took two rice mills on lease in Puducherry, strengthening our understanding of rice processing and laying the groundwork for future growth." },
  { year: "1991–1996", desc: "We moved from trading and leased operations to establishing our own rice-processing plant in Puducherry — a defining chapter that helped build recognition for the BNK name." },
  { year: "1997", desc: "We established BNK Modern Rice Mill (P) Ltd. (Unit 2) at Abishegapakkam near Puducherry, expanding production capabilities to serve local markets and Kerala." },
  { year: "1998", desc: "We acquired another rice-processing plant at Pudukkadai village in Cuddalore district, Tamil Nadu, helping us serve the diverse rice preferences of customers across Tamil Nadu." },
  { year: "1999", desc: "Unit 1 received government certification as a 100% Export Oriented Unit (EOU) for non-Basmati rice — a significant step in BNK Group's development as an export-focused business." },
  { year: "2005", desc: "We established Unit 3 at Abishegapakkam near Puducherry, strengthening our manufacturing capabilities and supporting our growing presence in domestic and Gulf markets." },
  { year: "2007", desc: "Unit 2 was upgraded with imported technology and fully automated manufacturing systems for processing Sona Masoori rice, strengthening our ability to serve domestic and international markets." },
  { year: "2009", desc: "Unit 1's capacity expanded from 3 MT/hr to 8 MT/hr with a Buhler (Germany) 8 TPH fully automated integrated milling system. A 0.5 MW power-generation plant was established, and Unit 1 received state-level recognition for energy conservation (2008)." },
  { year: "2010", desc: "We developed three multi-storey residential buildings (14,000 sq. ft.) for employee welfare. Unit 1 received state-level energy conservation recognition for 2009, and we registered a new brand for domestic and export markets." },
  { year: "2011", desc: "Our Founder and Chairman, Mr. B. Navakumar, was awarded a doctorate by an Italian university. In December 2011, Cyclone Thane severely affected operations — through team dedication, normal operations were restored over six months." },
  { year: "2012", desc: "Unit 1 received 'Export House' recognition from the Government of India. BNK Group also began extending its business interests into agricultural commodities." },
];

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
                  <div className="ms-card-left bg-white rounded-xl p-6 border border-[#E0E8D8] shadow-sm max-w-[420px] w-full">
                    <YearBadge year={m.year} />
                    <p className="text-[16px] leading-relaxed text-[#444] mt-3">{m.desc}</p>
                  </div>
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
                  <div className="ms-card-right bg-white rounded-xl p-6 border border-[#E0E8D8] shadow-sm max-w-[420px] w-full">
                    <YearBadge year={m.year} />
                    <p className="text-[16px] leading-relaxed text-[#444] mt-3">{m.desc}</p>
                  </div>
                )}
              </div>

              {/* Mobile card */}
              <div className="xl:hidden flex-1 min-w-0">
                <div className="bg-white rounded-xl p-5 border border-[#E0E8D8] shadow-sm">
                  <YearBadge year={m.year} />
                  <p className="text-[16px] leading-relaxed text-[#444] mt-3">{m.desc}</p>
                </div>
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
      <PageHero
        label="Our Story"
        title="Four Decades of Rice."
        titleAccent="One Global Journey."
        description="Established in 1984, BNK Group is a fully integrated rice processing company specialising in non-Basmati rice — combining decades of expertise with modern manufacturing technology to serve global markets."
        bgImage="/bkn/subpage/sub-banner03.webp"
      />

      {/* ── About Us ── */}
      <section className="w-full bg-llgreen section-pad">
        <div className="section-wid">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-20 items-center">
            <AnimateIn direction="left">
              <div className="flex flex-col gap-6">
                <h3 className="section-label">About Us</h3>
                <h2 className="section-ti">
                  Integrated. Export-Focused.<br />
                  <span className="text-green">Globally Trusted.</span>
                </h2>
                <p className="leading-relaxed">
                  BNK Group is a <strong className="text-green">100% Export Oriented Unit (EOU)</strong> specialising in non-Basmati rice. Combining decades of industry expertise with modern manufacturing technology, we serve diverse customer requirements across global markets.
                </p>
                <p className="leading-relaxed">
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
      <section className="w-full bg-beige section-pad">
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
                  <span className="text-green">to a Global Presence.</span>
                </h2>
                <p className="leading-relaxed">
                  Our journey began in <strong className="text-green">1984</strong> as a small rice-trading business in Puducherry, driven by a simple ambition: to bring quality rice to more customers and build a business founded on trust.
                </p>
                <p className="leading-relaxed">
                  Over the years, we invested in processing infrastructure, modern milling technology and integrated operations. With facilities across Puducherry and Tamil Nadu, we focus on careful grain selection, efficient processing and stringent quality control.
                </p>
                <p className="leading-relaxed">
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
      <section className="w-full bg-white section-pad">
        <div className="section-wid">
          <AnimateIn direction="up">
            <div className="flex flex-col gap-3 mb-10">
              <h3 className="section-label">Why Choose BNK Foods</h3>
              <h2 className="section-ti max-w-2xl">
                From Grain to Global.<br />
                <span className="text-green">Value at Every Step.</span>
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

                    <h4 className="text-[20px] font-semibold text-[#0F2013]">{item.title}</h4>
                    <p className="text-[16px] leading-relaxed text-[#555]">{item.desc}</p>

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
                <span style={{ color: "#CFEF54" }}>Driven by Values.</span>
              </h2>
            </div>
          </AnimateIn>

          {/* Vision + Mission — side by side */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
            {[
              {
                tag: "Vision",
                headline: "Where We're Headed",
                body: "To lead the food market by producing quality products through continuous innovation in product development, advanced technology, packaging and quality control — making BNK Foods a trusted name across the world by serving diverse customer needs with quality products, excellent service and affordable value.",
              },
              {
                tag: "Mission",
                headline: "How We Get There",
                body: "To deliver quality Indian rice through careful grain selection, modern processing, continuous improvement and customer-focused service. We aim to strengthen our manufacturing capabilities, build lasting global partnerships and meet evolving market needs without compromising our commitment to quality.",
              },
            ].map((card, i) => (
              <AnimateIn key={card.tag} direction={i === 0 ? "left" : "right"}>
                <div className="relative rounded-2xl p-8 xl:p-10 h-full overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)" }}>
                  {/* Tag pill */}
                  <span className="inline-block text-[12px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
                    style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
                    {card.tag}
                  </span>
                  <h3 className="text-[26px] font-semibold text-white mb-4">{card.headline}</h3>
                  <p className="text-white/80 text-[17px] leading-relaxed">{card.body}</p>

                  {/* Decorative quote mark */}
                  <span className="absolute bottom-4 right-6 text-[120px] font-black leading-none text-white/[0.04] select-none">&quot;</span>
                </div>
              </AnimateIn>
            ))}
          </div>

          {/* Values — full-width row */}
          <AnimateIn direction="up">
            <div className="rounded-2xl p-8 xl:p-10"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <div className="flex items-center gap-3 mb-7">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
                  Values
                </span>
                <h3 className="text-[22px] font-semibold text-white">What We Stand For</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {values.map((v, i) => (
                  <div key={v} className="flex gap-3 items-start">
                    <div className="mt-1.5 w-5 h-5 rounded-full shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: "rgba(207,239,84,0.15)", border: "1.5px solid #CFEF54" }}>
                      <span className="text-[10px] font-bold" style={{ color: "#CFEF54" }}>{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <p className="text-white/80 text-[16px] leading-relaxed">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          MILESTONES — animated vertical timeline
      ══════════════════════════════════════════ */}
      <section className="w-full bg-[#F7F9F4] section-pad">
        <div className="section-wid">
          <AnimateIn direction="up">
            <div className="flex flex-col gap-3 mb-10">
              <h3 className="section-label">Major Milestones</h3>
              <h2 className="section-ti max-w-2xl">
                A Journey Built<br />
                <span className="text-green">Milestone by Milestone.</span>
              </h2>
            </div>
          </AnimateIn>
          <MilestonesTimeline />
        </div>
      </section>

    </main>
  );
}
