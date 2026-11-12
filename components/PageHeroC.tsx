"use client";

import Link from "next/link";

interface PageHeroProps {
  label: string;
  title: string;
  titleAccent: string;
  description: string;
  bgImage?: string;
  stat?: { value: string; label: string };
  accentColor?: string;
}

/**
 * OPTION C — Minimal Editorial
 * Light #F8FFF7 background, large oversized title, thin top border accent,
 * description + stat sit beside the title on desktop.
 * Clean newspaper/editorial feel — content-first, no heavy backgrounds.
 */
export default function PageHero({
  label,
  title,
  titleAccent,
  description,
  bgImage,
  stat,
  accentColor = "#CFEF54",
}: PageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#F8FFF7]">

      {/* Top accent bar */}
      <div className="w-full h-[4px]" style={{ background: `linear-gradient(to right, #0C5402, ${accentColor}, #0C5402)` }} />

      {/* Subtle background image watermark — very low opacity */}
      {bgImage && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `url('${bgImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      )}

      {/* Faint radial glow top-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #CFEF54 0%, transparent 70%)" }}
      />

      <div className="section-wid relative z-10 pt-10 pb-0">

        {/* Breadcrumb */}
        <div className="hero-breadcrumb flex items-center gap-2 text-[#888] text-[14px] sm:text-[15px] font-medium mb-8">
          <Link href="/" className="hover:text-[#0C5402] transition-colors">Home</Link>
          <span className="text-[#ccc]">/</span>
          <span style={{ color: "#0C5402" }}>{label}</span>
        </div>

        {/* Main grid: title left, desc+stat right on desktop */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-8 xl:gap-16 items-end pb-12 xl:pb-16 border-b-2 border-[#E0EDD8]">

          {/* Left: label + headline */}
          <div className="flex flex-col gap-4">
            {/* Label pill */}
            <span
              className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "#0C5402", color: "#CFEF54" }}
            >
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: accentColor }} />
              {label}
            </span>

            {/* Headline — oversized, dark */}
            <h1 className="hero-title banner-title text-[#0F2013] leading-tight">
              {title}<br />
              <span style={{ color: "#0C5402" }}>{titleAccent}</span>
            </h1>
          </div>

          {/* Right: stat + description + accent line */}
          <div className="flex flex-col gap-5 xl:pb-2">

            {/* Stat */}
            {stat && (
              <div className="hero-stat flex items-baseline gap-3">
                <span className="stat-hero leading-none" style={{ color: "#0C5402" }}>
                  {stat.value.replace(/\+$/, "")}
                  {stat.value.endsWith("+") && (
                    <span style={{ color: accentColor }}>+</span>
                  )}
                </span>
                <span className="text-[#555] font-medium text-[18px] sm:text-[20px]">{stat.label}</span>
              </div>
            )}

            {/* Description */}
            <p className="hero-desc text-[#444] text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed">
              {description}
            </p>

            {/* Accent line */}
            <div className="hero-line h-[3px] w-12 rounded-full" style={{ backgroundColor: accentColor }} />
          </div>
        </div>

        {/* Bottom image strip — page image as a wide cinematic band */}
        {bgImage && (
          <div className="w-full h-[240px] sm:h-[320px] xl:h-[420px] overflow-hidden rounded-t-2xl mt-0 relative">
            <img
              src={bgImage}
              alt=""
              aria-hidden
              className="w-full h-full object-cover object-center"
            />
            {/* Very subtle top fade only */}
            <div
              className="absolute inset-x-0 top-0 h-10"
              style={{ background: "linear-gradient(to bottom, #F8FFF7, transparent)" }}
            />
          </div>
        )}
      </div>

    </section>
  );
}
