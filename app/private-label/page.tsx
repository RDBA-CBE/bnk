"use client";

import Link from "next/link";
import { ArrowRight, Package, Tag, Globe, Boxes, BarChart3, Truck } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";

const whyPoints = [
  { icon: <BarChart3 className="w-5 h-5" />, label: "Consistent product quality" },
  { icon: <Globe className="w-5 h-5" />, label: "Support for market expansion" },
  { icon: <Truck className="w-5 h-5" />, label: "Efficient order fulfilment" },
  { icon: <Package className="w-5 h-5" />, label: "Flexible product & packaging options" },
  { icon: <Tag className="w-5 h-5" />, label: "Market expertise" },
  { icon: <Boxes className="w-5 h-5" />, label: "Flexible MOQs" },
];

export default function PrivateLabelPage() {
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
              <span style={{ color: "#CFEF54" }}>Private Label</span>
            </div>

            <span className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "rgba(207,239,84,0.12)", color: "#CFEF54", border: "1px solid rgba(207,239,84,0.25)" }}>
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#CFEF54" }} />
              Private Label
            </span>

            <h1 className="hero-title banner-title !text-white leading-tight">
              Your Brand.<br />
              <span style={{ color: "#CFEF54" }}>Our Expertise.</span>
            </h1>

            <p className="hero-desc text-white/65 text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed max-w-xl">
              At BNK Foods, we help businesses develop private-label rice products that reflect their brand identity and meet their target market&apos;s needs.
            </p>

            <div className="hero-stat flex flex-wrap gap-6 sm:gap-10 mt-2 pt-6 border-t border-white/10">
              {[
                { num: "7", label: "Rice Varieties" },
                { num: "100%", label: "Export Oriented" },
                { num: "42+", label: "Years of Expertise" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="text-[28px] sm:text-[32px] font-semibold leading-none" style={{ color: "#CFEF54" }}>{s.num}</span>
                  <span className="text-[13px] font-semibold uppercase tracking-wider text-white/50">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-1">
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Get a Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-[17px] font-semibold">
                Talk to our team <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative xl:flex-1 w-full xl:w-auto">
            <div className="absolute -inset-3 rounded-2xl opacity-20 pointer-events-none" style={{ border: "1px solid #CFEF54" }} />
            <div className="relative rounded-2xl overflow-hidden" style={{ height: "clamp(260px,38vw,520px)" }}>
              <img src="/bkn/subpage/p2.webp" alt="BNK private label packaging" className="w-full h-full object-cover" />
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(15,32,19,0.7) 0%, rgba(15,32,19,0.1) 50%, transparent 100%)" }} />
              <div className="absolute inset-y-0 left-0 w-20 hidden xl:block"
                style={{ background: "linear-gradient(to right, #0F2013, transparent)" }} />
              <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: "#CFEF54", color: "#0C5402" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C5402] inline-block" />
                Custom Packaging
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
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-20 items-start">
            <AnimateIn direction="left">
              <div className="flex flex-col gap-6">
                <h3 className="section-label">What We Offer</h3>
                <h2 className="section-ti">
                  Built Around<br />
                  <span className="text-green">Your Business.</span>
                </h2>
                <p className="leading-relaxed">
                  At BNK Foods, we help businesses develop private-label rice products that reflect their brand identity and meet their target market&apos;s needs. From product selection and quality specifications to customized packaging, we work with you to create rice offerings that align with your business goals.
                </p>
                <p className="leading-relaxed">
                  Our private-label capabilities cover a range of rice varieties, packaging formats and product specifications, subject to availability and order requirements. With our manufacturing experience and focus on quality, value and reliable service, we support businesses looking to launch a new brand, expand an existing product range or explore new markets.
                </p>
                <p className="leading-relaxed">
                  Whether you are entering the rice industry or growing your presence in established markets, BNK Foods is committed to building a reliable partnership that supports your long-term growth.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn direction="right">
              <div className="grid grid-cols-2 gap-4">
                {["/bkn/subpage/p1.webp", "/bkn/subpage/p2.webp", "/bkn/subpage/p2.webp", "/bkn/subpage/p1.webp"].map((src, i) => (
                  <div key={i} className="bg-[#F8FFF7] rounded-xl p-4 flex items-center justify-center aspect-square border border-[#D0E8C0]">
                    <img src={src} alt={`BNK private label pack ${i + 1}`} className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── Why Partner ── */}
      <section className="w-full bg-[#0F2013] section-pad">
        <div className="section-wid">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-20 items-center">
            <AnimateIn direction="left">
              <div className="flex flex-col gap-4">
                <p className="section-label-sec !text-[#CFEF54]">Why Partner with BNK Foods?</p>
                <h2 className="section-ti !text-white">
                  The Partner You<br />
                  <span style={{ color: "#CFEF54" }}>Can Rely On.</span>
                </h2>
                <p className="text-[16px] leading-relaxed mt-2" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Looking for a rice variety that fits your customer preferences, packaging needs and target market? Our team can help you explore suitable products and discuss your requirements.
                </p>
                <div className="flex gap-4 mt-4 flex-wrap">
                  <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                    Get a Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="/contact" className="btn-sec !text-white !border-white self-center">
                    Talk to our team
                  </Link>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn direction="right">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                {whyPoints.map((point, i) => (
                  <div key={point.label}
                    className="flex items-center gap-4 py-5 px-3"
                    style={{
                      borderBottom: "1px solid rgba(255,255,255,0.07)",
                      borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.07)" : undefined,
                    }}>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(207,239,84,0.1)", color: "#CFEF54" }}>
                      {point.icon}
                    </div>
                    <span className="text-[16px] font-medium text-white">{point.label}</span>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

    </main>
  );
}
