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
 * OPTION A — Split Layout
 * Left: dark #0F2013 panel with breadcrumb + label + title + desc
 * Right: full-height page image with a green tint overlay
 * On mobile: stacks — image on top (short), content below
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
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#0F2013" }}>
      <div className="flex flex-col xl:flex-row min-h-[clamp(420px,52vw,680px)]">

        {/* ── LEFT: content panel ── */}
        <div className="relative flex flex-col justify-center xl:w-[52%] shrink-0 px-6 sm:px-10 xl:px-0 py-14 xl:py-0 order-2 xl:order-1">

          {/* Dot grid texture */}
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

          {/* Vertical accent bar */}
          <div className="absolute left-0 top-0 bottom-0 w-[3px] hidden xl:block"
            style={{ background: `linear-gradient(to bottom, transparent, ${accentColor}, transparent)` }} />

          <div className="section-wid xl:w-full xl:max-w-[600px] xl:ml-auto xl:pr-16 relative z-10 flex flex-col gap-5">

            {/* Breadcrumb */}
            <div className="hero-breadcrumb flex items-center gap-2 text-white/40 text-[14px] sm:text-[15px] font-medium">
              <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
              <span>/</span>
              <span style={{ color: accentColor }}>{label}</span>
            </div>

            {/* Label pill */}
            <span
              className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: `${accentColor}18`, color: accentColor, border: `1px solid ${accentColor}30` }}
            >
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: accentColor }} />
              {label}
            </span>

            {/* Headline */}
            <h1 className="hero-title banner-title !text-white leading-tight">
              {title}<br />
              <span style={{ color: accentColor }}>{titleAccent}</span>
            </h1>

            {/* Stat */}
            {stat && (
              <div className="hero-stat flex items-baseline gap-3">
                <span className="stat-hero leading-none" style={{ color: accentColor }}>
                  {stat.value.replace(/\+$/, "")}
                  {stat.value.endsWith("+") && <span className="text-white">+</span>}
                </span>
                <span className="text-white/70 font-medium text-[18px] sm:text-[20px]">{stat.label}</span>
              </div>
            )}

            {/* Description */}
            <p className="hero-desc text-white/70 text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed max-w-xl">
              {description}
            </p>

            {/* Accent line */}
            <div className="hero-line h-[2px] w-12 rounded-full mt-1" style={{ backgroundColor: accentColor }} />
          </div>
        </div>

        {/* ── RIGHT: image panel ── */}
        <div className="relative xl:flex-1 h-[220px] sm:h-[300px] xl:h-auto order-1 xl:order-2 overflow-hidden">
          {bgImage ? (
            <>
              <img
                src={bgImage}
                alt=""
                aria-hidden
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Green tint overlay */}
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to right, #0F2013 0%, rgba(15,32,19,0.55) 30%, rgba(12,84,2,0.25) 100%)" }} />
              {/* Left fade into content panel */}
              <div className="absolute inset-y-0 left-0 w-24 hidden xl:block"
                style={{ background: "linear-gradient(to right, #0F2013, transparent)" }} />
            </>
          ) : (
            /* Fallback: decorative pattern if no image */
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, #0C5402 0%, #1a7a0a 100%)" }}>
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
            </div>
          )}

          {/* Accent corner tag */}
          <div className="absolute bottom-5 right-5 hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-bold uppercase tracking-widest"
            style={{ backgroundColor: accentColor, color: "#0C5402" }}>
            BNK Foods
          </div>
        </div>

      </div>

      {/* Bottom wave into white */}
      <div className="absolute bottom-0 left-0 right-0 h-[36px] overflow-hidden">
        <svg viewBox="0 0 1440 36" preserveAspectRatio="none" className="w-full h-full" fill="white">
          <path d="M0,36 C360,0 1080,0 1440,36 L1440,36 L0,36 Z" />
        </svg>
      </div>
    </section>
  );
}
