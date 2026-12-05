"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";

const regions = [
  { name: "North America", detail: "United States & Canada" },
  { name: "Europe", detail: "UK, Germany, France & more" },
  { name: "Gulf Region", detail: "UAE, Saudi Arabia, Qatar & more" },
  { name: "Asia", detail: "Southeast Asia & beyond" },
];

export default function GlobalReachPage() {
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
              <span style={{ color: "#CFEF54" }}>Global Reach</span>
            </div>

            <span className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "rgba(207,239,84,0.12)", color: "#CFEF54", border: "1px solid rgba(207,239,84,0.25)" }}>
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#CFEF54" }} />
              Global Reach
            </span>

            <h1 className="hero-title banner-title !text-white leading-tight">
              From India to<br />
              <span style={{ color: "#CFEF54" }}>Global Tables.</span>
            </h1>

            <p className="hero-desc text-white/65 text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed max-w-xl">
              From southern India to international markets, BNK Foods brings the diversity of Indian rice to customers across North America, Europe, the Gulf region and Asia.
            </p>

            <div className="hero-stat flex flex-wrap gap-6 sm:gap-10 mt-2 pt-6 border-t border-white/10">
              {[
                { num: "10+", label: "Countries" },
                { num: "4", label: "Regions" },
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
                Partner with BNK Foods <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-[17px] font-semibold">
                Make a business enquiry <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative xl:flex-1 w-full xl:w-auto">
            <div className="absolute -inset-3 rounded-2xl opacity-20 pointer-events-none" style={{ border: "1px solid #CFEF54" }} />
            <div className="relative rounded-2xl overflow-hidden" style={{ height: "clamp(260px,38vw,520px)" }}>
              <img src="/bkn/subpage/s10.webp" alt="BNK global export" className="w-full h-full object-cover" />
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
                <h3 className="section-label">Our Reach</h3>
                <h2 className="section-ti">
                  Indian Rice.<br />
                  <span className="text-green">Global Markets.</span>
                </h2>
                <p className="leading-relaxed">
                  From southern India to international markets, BNK Foods brings the diversity of Indian rice to customers across North America, Europe, the Gulf region and Asia.
                </p>
                <p className="leading-relaxed">
                  We understand that every market has its own culinary traditions, product specifications and business requirements. Beyond delivering quality rice, we value reliable service, clear communication and lasting partnerships that support our customers&apos; growth worldwide.
                </p>
                <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-2">
                  {regions.map((r) => (
                    <div key={r.name} className="flex flex-col gap-1 p-4 sm:p-5 rounded-xl border border-[#D0E8C0] bg-[#F8FFF7]">
                      <span className="text-[15px] sm:text-[17px] font-semibold text-[#0F2013]">{r.name}</span>
                      <span className="text-[13px] sm:text-[14px] text-[#666]">{r.detail}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4 mt-2 flex-wrap">
                  <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                    Partner with BNK Foods <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="/contact" className="btn-sec self-center">
                    Make a business enquiry
                  </Link>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn direction="right">
              <div className="flex flex-col gap-6">
                <div className="relative w-full aspect-[16/9]">
                  <Image src="/bkn/subpage/s1.webp" alt="BNK global export map" fill className="object-contain" sizes="(max-width: 1024px) 100vw, 50vw" />
                </div>
                <div className="flex items-center gap-6 p-6 rounded-2xl bg-[#0F2013]">
                  <div className="flex flex-col">
                    <span className="stat-num !text-[#CFEF54]">10+</span>
                    <span className="text-[15px] font-semibold uppercase tracking-widest text-white/60 mt-1">Countries Reached</span>
                  </div>
                  <div className="w-[1px] self-stretch bg-white/10" />
                  <p className="text-[15px] leading-relaxed text-white/70">
                    Supplying importers, distributors and private label brands across global markets.
                  </p>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── CTA strip ── */}
      <section className="w-full bg-[#0F2013] section-pad">
        <div className="section-wid">
          <AnimateIn direction="up">
            <div className="flex flex-col xl:flex-row items-center justify-between gap-8">
              <div className="flex flex-col gap-3">
                <h2 className="section-ti !text-white">
                  Ready to Source<br />
                  <span style={{ color: "#CFEF54" }}>Indian Rice?</span>
                </h2>
                <p className="text-[17px] leading-relaxed max-w-xl" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Our team is ready to understand your requirements and help you find the right rice for your market.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                  Partner with BNK Foods <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="btn-sec !text-white !border-white self-center">
                  Make a business enquiry
                </Link>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

    </main>
  );
}
