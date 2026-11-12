"use client";

import Link from "next/link";

interface SubPageHeroProps {
  label: string;
  title: string;
  titleAccent?: string;
  description?: string;
  bgImage?: string;
  accentColor?: string;
  variant?: "split" | "centered" | "minimal" | "with-image" | "with-stats" | "premium" | "editorial" | "immersive";
  stats?: Array<{ value: string; label: string }>;
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

/**
 * Variant A — Split Layout (similar to PageHero but lighter)
 * Left: content panel on dark bg
 * Right: image with gradient overlay
 */
function SplitHero({
  label,
  title,
  titleAccent,
  description,
  bgImage,
  accentColor = "#CFEF54",
  cta,
}: SubPageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#0F2013" }}>
      <div className="flex flex-col xl:flex-row min-h-[clamp(380px,48vw,580px)]">
        <div className="relative flex flex-col justify-center xl:w-[55%] shrink-0 px-6 sm:px-10 xl:px-0 py-12 xl:py-0 order-2 xl:order-1">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          <div className="absolute left-0 top-0 bottom-0 w-[3px] hidden xl:block"
            style={{ background: `linear-gradient(to bottom, transparent, ${accentColor}, transparent)` }} />
          <div className="section-wid xl:w-full xl:max-w-[580px] xl:ml-auto xl:pr-16 relative z-10 flex flex-col gap-5">
            <div className="hero-breadcrumb flex items-center gap-2 text-white/40 text-[14px] sm:text-[15px] font-medium">
              <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
              <span>/</span>
              <span style={{ color: accentColor }}>{label}</span>
            </div>
            <span
              className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: `${accentColor}18`, color: accentColor, border: `1px solid ${accentColor}30` }}
            >
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: accentColor }} />
              {label}
            </span>
            <h1 className="hero-title banner-title !text-white leading-tight">
              {title}
              {titleAccent && <br />}
              {titleAccent && <span style={{ color: accentColor }}>{titleAccent}</span>}
            </h1>
            {description && (
              <p className="hero-desc text-white/70 text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed max-w-xl">
                {description}
              </p>
            )}
            <div className="hero-line h-[2px] w-12 rounded-full mt-1" style={{ backgroundColor: accentColor }} />
            {cta && (
              <Link
                href={cta.href}
                className="inline-flex w-fit items-center gap-2 px-6 py-3 rounded-full font-semibold text-[14px] mt-4 transition-all"
                style={{ backgroundColor: accentColor, color: "#0C5402" }}
              >
                {cta.label}
              </Link>
            )}
          </div>
        </div>
        <div className="relative xl:flex-1 h-[200px] sm:h-[280px] xl:h-auto order-1 xl:order-2 overflow-hidden">
          {bgImage ? (
            <>
              <img src={bgImage} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to right, #0F2013 0%, rgba(15,32,19,0.55) 30%, rgba(12,84,2,0.25) 100%)" }} />
              <div className="absolute inset-y-0 left-0 w-24 hidden xl:block"
                style={{ background: "linear-gradient(to right, #0F2013, transparent)" }} />
            </>
          ) : (
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, #0C5402 0%, #1a7a0a 100%)" }}>
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
            </div>
          )}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[36px] overflow-hidden">
        <svg viewBox="0 0 1440 36" preserveAspectRatio="none" className="w-full h-full" fill="white">
          <path d="M0,36 C360,0 1080,0 1440,36 L1440,36 L0,36 Z" />
        </svg>
      </div>
    </section>
  );
}

/**
 * Variant B — Centered Hero (text centered, optional background image)
 * Good for simpler sub-pages
 */
function CenteredHero({
  label,
  title,
  titleAccent,
  description,
  bgImage,
  accentColor = "#CFEF54",
  cta,
}: SubPageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#0F2013" }}>
      {bgImage && (
        <>
          <img src={bgImage} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #0F2013 0%, rgba(15,32,19,0.8) 100%)" }} />
        </>
      )}
      <div className="relative z-10 section-wid flex flex-col items-center text-center py-16 xl:py-24 gap-6">
        <div className="hero-breadcrumb flex items-center gap-2 text-white/40 text-[14px] sm:text-[15px] font-medium">
          <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
          <span>/</span>
          <span style={{ color: accentColor }}>{label}</span>
        </div>
        <span
          className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
          style={{ backgroundColor: `${accentColor}18`, color: accentColor, border: `1px solid ${accentColor}30` }}
        >
          <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: accentColor }} />
          {label}
        </span>
        <h1 className="hero-title banner-title !text-white leading-tight max-w-3xl">
          {title}
          {titleAccent && <br />}
          {titleAccent && <span style={{ color: accentColor }}>{titleAccent}</span>}
        </h1>
        {description && (
          <p className="hero-desc text-white/70 text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed max-w-2xl">
            {description}
          </p>
        )}
        <div className="hero-line h-[2px] w-16 rounded-full mx-auto mt-2" style={{ backgroundColor: accentColor }} />
        {cta && (
          <Link
            href={cta.href}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-[15px] mt-2 transition-all"
            style={{ backgroundColor: accentColor, color: "#0C5402" }}
          >
            {cta.label}
          </Link>
        )}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[36px] overflow-hidden">
        <svg viewBox="0 0 1440 36" preserveAspectRatio="none" className="w-full h-full" fill="white">
          <path d="M0,36 C360,0 1080,0 1440,36 L1440,36 L0,36 Z" />
        </svg>
      </div>
    </section>
  );
}

/**
 * Variant C — Minimal Hero (compact, no image)
 * Good for nested pages or sections within a page
 */
function MinimalHero({
  label,
  title,
  titleAccent,
  description,
  accentColor = "#CFEF54",
}: SubPageHeroProps) {
  return (
    <section className="relative w-full" style={{ backgroundColor: "#0F2013" }}>
      <div className="section-wid flex flex-col xl:flex-row xl:items-center justify-between gap-6 py-10 xl:py-14">
        <div className="flex flex-col gap-4">
          <div className="hero-breadcrumb flex items-center gap-2 text-white/40 text-[14px] sm:text-[15px] font-medium">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: accentColor }}>{label}</span>
          </div>
          <span
            className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
            style={{ backgroundColor: `${accentColor}18`, color: accentColor, border: `1px solid ${accentColor}30` }}
          >
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: accentColor }} />
            {label}
          </span>
          <h1 className="hero-title banner-title !text-white leading-tight">
            {title}
            {titleAccent && <br />}
            {titleAccent && <span style={{ color: accentColor }}>{titleAccent}</span>}
          </h1>
        </div>
        {description && (
          <p className="hero-desc text-white/70 text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed max-w-xl xl:max-w-[500px]">
            {description}
          </p>
        )}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[24px] overflow-hidden">
        <svg viewBox="0 0 1440 24" preserveAspectRatio="none" className="w-full h-full" fill="white">
          <path d="M0,24 C360,0 1080,0 1440,24 L1440,24 L0,24 Z" />
        </svg>
      </div>
    </section>
  );
}

/**
 * Variant D — With Image on Right (content left, image right)
 * Similar to SplitHero but with more balanced proportions
 */
function WithImageHero({
  label,
  title,
  titleAccent,
  description,
  bgImage,
  accentColor = "#CFEF54",
  cta,
}: SubPageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#0F2013" }}>
      <div className="flex flex-col xl:flex-row min-h-[clamp(360px,45vw,520px)]">
        <div className="relative flex flex-col justify-center xl:w-[50%] shrink-0 px-6 sm:px-10 xl:px-0 py-12 xl:py-0 order-2 xl:order-1">
          <div className="section-wid xl:w-full xl:max-w-[500px] xl:ml-auto xl:pr-16 relative z-10 flex flex-col gap-5">
            <div className="hero-breadcrumb flex items-center gap-2 text-white/40 text-[14px] sm:text-[15px] font-medium">
              <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
              <span>/</span>
              <span style={{ color: accentColor }}>{label}</span>
            </div>
            <span
              className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: `${accentColor}18`, color: accentColor, border: `1px solid ${accentColor}30` }}
            >
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: accentColor }} />
              {label}
            </span>
            <h1 className="hero-title banner-title !text-white leading-tight">
              {title}
              {titleAccent && <br />}
              {titleAccent && <span style={{ color: accentColor }}>{titleAccent}</span>}
            </h1>
            {description && (
              <p className="hero-desc text-white/70 text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed max-w-xl">
                {description}
              </p>
            )}
            <div className="hero-line h-[2px] w-12 rounded-full mt-1" style={{ backgroundColor: accentColor }} />
            {cta && (
              <Link
                href={cta.href}
                className="inline-flex w-fit items-center gap-2 px-6 py-3 rounded-full font-semibold text-[14px] mt-4 transition-all"
                style={{ backgroundColor: accentColor, color: "#0C5402" }}
              >
                {cta.label}
              </Link>
            )}
          </div>
        </div>
        <div className="relative xl:w-[50%] h-[200px] sm:h-[280px] xl:h-auto order-1 xl:order-2 overflow-hidden">
          {bgImage ? (
            <>
              <img src={bgImage} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to left, #0F2013 0%, rgba(15,32,19,0.4) 30%, transparent 100%)" }} />
              <div className="absolute inset-y-0 right-0 w-24 hidden xl:block"
                style={{ background: "linear-gradient(to left, #0F2013, transparent)" }} />
            </>
          ) : (
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, #0C5402 0%, #1a7a0a 100%)" }}>
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
            </div>
          )}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[36px] overflow-hidden">
        <svg viewBox="0 0 1440 36" preserveAspectRatio="none" className="w-full h-full" fill="white">
          <path d="M0,36 C360,0 1080,0 1440,36 L1440,36 L0,36 Z" />
        </svg>
      </div>
    </section>
  );
}

/**
 * Variant E — With Stats (centered with stat cards below headline)
 * Good for pages highlighting metrics
 */
function WithStatsHero({
  label,
  title,
  titleAccent,
  description,
  bgImage,
  accentColor = "#CFEF54",
  stats = [],
  cta,
}: SubPageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#0F2013" }}>
      {bgImage && (
        <>
          <img src={bgImage} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #0F2013 0%, rgba(15,32,19,0.8) 100%)" }} />
        </>
      )}
      <div className="relative z-10 section-wid flex flex-col items-center text-center py-16 xl:py-24 gap-6">
        <div className="hero-breadcrumb flex items-center gap-2 text-white/40 text-[14px] sm:text-[15px] font-medium">
          <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
          <span>/</span>
          <span style={{ color: accentColor }}>{label}</span>
        </div>
        <span
          className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
          style={{ backgroundColor: `${accentColor}18`, color: accentColor, border: `1px solid ${accentColor}30` }}
        >
          <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: accentColor }} />
          {label}
        </span>
        <h1 className="hero-title banner-title !text-white leading-tight max-w-3xl">
          {title}
          {titleAccent && <br />}
          {titleAccent && <span style={{ color: accentColor }}>{titleAccent}</span>}
        </h1>
        {description && (
          <p className="hero-desc text-white/70 text-[17px] sm:text-[18px] xl:text-[19px] leading-relaxed max-w-2xl">
            {description}
          </p>
        )}
        {stats.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-{stats.length} gap-4 w-full max-w-4xl mt-8">
            {stats.map((stat, i) => (
              <div key={i} className="p-6 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="stat-hero leading-none mb-2" style={{ color: accentColor, fontSize: "clamp(36px,5vw,52px)" }}>
                  {stat.value}
                </div>
                <div className="text-white/70 font-medium text-[16px] sm:text-[18px]">{stat.label}</div>
              </div>
            ))}
          </div>
        )}
        <div className="hero-line h-[2px] w-16 rounded-full mx-auto mt-6" style={{ backgroundColor: accentColor }} />
        {cta && (
          <Link
            href={cta.href}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-[15px] mt-2 transition-all"
            style={{ backgroundColor: accentColor, color: "#0C5402" }}
          >
            {cta.label}
          </Link>
        )}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[36px] overflow-hidden">
        <svg viewBox="0 0 1440 36" preserveAspectRatio="none" className="w-full h-full" fill="white">
          <path d="M0,36 C360,0 1080,0 1440,36 L1440,36 L0,36 Z" />
        </svg>
      </div>
    </section>
  );
}

/**
 * Variant F — Premium Hero (asymmetric, glassmorphism, animated orbs)
 * High-end feel with layered depth, floating orbs, and premium typography
 */
function PremiumHero({
  label,
  title,
  titleAccent,
  description,
  bgImage,
  accentColor = "#CFEF54",
  cta,
  secondaryCta,
}: SubPageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#0F2013" }}>
      {/* Animated gradient orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full blur-[120px] opacity-20 animate-pulse-slow"
          style={{ background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)` }} />
        <div className="absolute -bottom-40 -left-40 w-72 h-72 rounded-full blur-[100px] opacity-15 animate-pulse-slow delay-1000"
          style={{ background: "radial-gradient(circle, #0C5402 0%, transparent 70%)" }} />
        <div className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full blur-[80px] opacity-10 animate-float"
          style={{ background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)` }} />
      </div>

      {/* Subtle grid pattern */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative z-10 flex flex-col xl:flex-row min-h-[clamp(480px,58vw,720px)]">
        {/* Left: Content with glassmorphism card */}
        <div className="relative flex flex-col justify-center xl:w-[55%] shrink-0 px-6 sm:px-10 xl:px-0 py-16 xl:py-0 order-2 xl:order-1">
          <div className="section-wid xl:w-full xl:max-w-[620px] xl:ml-auto xl:pr-16 relative z-10 flex flex-col gap-6">

            {/* Breadcrumb */}
            <div className="hero-breadcrumb flex items-center gap-2 text-white/40 text-[13px] sm:text-[14px] font-medium tracking-wide">
              <Link href="/" className="hover:text-white/70 transition-colors flex items-center gap-1">Home</Link>
              <span style={{ color: accentColor }}>/</span>
              <span style={{ color: accentColor, fontWeight: 500 }}>{label}</span>
            </div>

            {/* Premium label pill */}
            <span
              className="hero-label inline-flex w-fit items-center gap-2 text-[11px] font-bold uppercase tracking-widest px-4 py-2 rounded-full backdrop-blur-sm"
              style={{ backgroundColor: `${accentColor}1A`, color: accentColor, border: `1px solid ${accentColor}33` }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: accentColor }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: accentColor }} />
              </span>
              {label}
            </span>

            {/* Headline with gradient accent */}
            <h1 className="hero-title banner-title !text-white leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(38px, 5.5vw, 64px)", lineHeight: "clamp(42px, 5.8vw, 70px)" }}>
              {title.split(' ').map((word, i) => (
                <span key={i} className="block">
                  {word}
                  {i === Math.floor(title.split(' ').length / 2) && titleAccent && (
                    <span className="relative inline-block" style={{ color: accentColor }}>
                      <span className="absolute -bottom-2 left-0 right-0 h-1.5 rounded-full opacity-30" style={{ backgroundColor: accentColor }} />
                      {' ' + titleAccent}
                    </span>
                  )}
                </span>
              ))}
            </h1>

            {/* Description with better typography */}
            {description && (
              <p className="hero-desc leading-relaxed max-w-xl text-white/75"
                style={{ fontSize: "clamp(17px, 2vw, 20px)", lineHeight: "1.8" }}>
                {description}
              </p>
            )}

            {/* Decorative divider */}
            <div className="flex items-center gap-4 mt-2">
              <div className="flex-1 h-px rounded-full" style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }} />
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
              <div className="w-px h-2 rounded-full" style={{ backgroundColor: `${accentColor}80` }} />
            </div>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center gap-4 mt-6">
              {cta && (
                <Link
                  href={cta.href}
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-[15px] transition-all duration-300 shadow-lg"
                  style={{ backgroundColor: accentColor, color: "#0C5402", boxShadow: `0 20px 40px -15px ${accentColor}40` }}
                >
                  {cta.label}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-medium text-[14px] transition-all duration-300 backdrop-blur-sm border"
                  style={{ color: "rgba(255,255,255,0.9)", borderColor: "rgba(255,255,255,0.15)", backgroundColor: "rgba(255,255,255,0.03)" }}
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 mt-10 pt-6 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="flex items-center gap-2 text-white/40 text-[12px] font-medium uppercase tracking-wider">Trusted by</div>
              <div className="flex items-center gap-4 opacity-50 hover:opacity-100 transition-opacity">
                <span className="text-white/30 text-[13px] font-semibold tracking-wide">Global buyers</span>
                <span className="text-white/30 text-[13px] font-semibold tracking-wide">Quality cert.</span>
                <span className="text-white/30 text-[13px] font-semibold tracking-wide">25+ years</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Immersive image panel with depth */}
        <div className="relative xl:flex-1 h-[240px] sm:h-[320px] xl:h-auto order-1 xl:order-2 overflow-hidden">
          {bgImage ? (
            <>
              <img
                src={bgImage}
                alt=""
                aria-hidden
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 hover:scale-[1.02]"
              />
              {/* Multi-layer gradient overlay - seamless blend with left panel #0F2013 */}
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(90deg, #0F2013 0%, #0F2013 35%, rgba(15,32,19,0.7) 50%, rgba(12,84,2,0.2) 70%, transparent 100%)" }} />
              {/* Subtle radial accent - positioned away from blend zone */}
              <div className="absolute inset-0"
                style={{ background: `radial-gradient(ellipse at 70% 30%, ${accentColor}10 0%, transparent 50%)` }} />
              {/* Vignette for depth */}
              <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 100px rgba(0,0,0,0.3)" }} />
            </>
          ) : (
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, #0C5402 0%, #0F2013 50%, #1a7a0a 100%)" }}>
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
              {/* Floating geometric shapes */}
              <div className="absolute top-20 left-10 w-24 h-24 border rounded-2xl rotate-12 opacity-20 animate-float" style={{ borderColor: accentColor }} />
              <div className="absolute bottom-20 right-10 w-16 h-16 border rounded-full -rotate-6 opacity-15 animate-float delay-500" style={{ borderColor: accentColor }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border rounded-xl rotate-45 opacity-10 animate-pulse-slow" style={{ borderColor: accentColor }} />
            </div>
          )}

          {/* Corner badge */}
          <div className="absolute bottom-6 left-6 hidden xl:flex flex-col items-start gap-1 px-4 py-3 rounded-2xl backdrop-blur-md"
            style={{ backgroundColor: "rgba(15,32,19,0.8)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: accentColor }}>BNK Foods</span>
            <span className="text-white/60 text-[12px] font-medium">Premium Rice Since 1998</span>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 h-[48px] overflow-hidden">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="w-full h-full" fill="white">
          <path d="M0,48 C300,0 1140,0 1440,48 L1440,48 L0,48 Z" />
        </svg>
      </div>

      <style jsx global>{`
        @keyframes pulse-slow { 0%, 100% { opacity: 0.15; transform: scale(1); } 50% { opacity: 0.25; transform: scale(1.05); } }
        @keyframes float { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-20px) rotate(5deg); } }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-float { animation: float 8s ease-in-out infinite; }
        .delay-500 { animation-delay: 500ms; }
        .delay-1000 { animation-delay: 1000ms; }
      `}</style>
    </section>
  );
}

/**
 * Variant G — Editorial Hero (magazine-style, bold typography, asymmetric)
 * Content-first design with strong visual hierarchy, great for story pages
 */
function EditorialHero({
  label,
  title,
  titleAccent,
  description,
  bgImage,
  accentColor = "#CFEF54",
  cta,
}: SubPageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#0F2013" }}>
      {/* Large decorative number/accent */}
      <div aria-hidden className="pointer-events-none absolute top-0 left-0 xl:left-10 top-20 xl:top-40 z-0">
        <span className="block font-black uppercase tracking-tight leading-none select-none"
          style={{ fontSize: "clamp(80px, 12vw, 180px)", color: "rgba(207,239,84,0.04)", lineHeight: 0.8, fontWeight: 900 }}>
          01
        </span>
      </div>

      {/* Accent line running down */}
      <div aria-hidden className="pointer-events-none absolute left-10 xl:left-[80px] top-20 xl:top-40 bottom-20 w-px hidden xl:block"
        style={{ background: `linear-gradient(to bottom, ${accentColor}, transparent)` }} />

      <div className="relative z-10 section-wid flex flex-col xl:flex-row min-h-[clamp(480px,55vw,680px)] items-start xl:items-center justify-between gap-12 px-6 sm:px-10 xl:px-0 py-16 xl:py-0">
        {/* Left: Editorial content */}
        <div className="xl:w-[55%] xl:pl-16 xl:pt-12 relative">
          {/* Vertical accent bar */}
          <div className="absolute left-0 top-12 bottom-12 w-[2px] hidden xl:block" style={{ backgroundColor: accentColor }} />

          <div className="flex flex-col gap-8 xl:pl-8">
            {/* Category/Label */}
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest letter-spacing-[0.2em]" style={{ color: accentColor }}>{label}</span>
              <div className="w-16 h-px" style={{ backgroundColor: `${accentColor}40` }} />
              <span className="text-white/30 text-[11px] font-medium uppercase tracking-wider">Sub-page</span>
            </div>

            {/* Main headline - large, editorial style */}
            <h1 className="hero-title banner-title !text-white leading-[1.02] tracking-tight"
              style={{ fontSize: "clamp(42px, 6vw, 72px)", fontWeight: 700, letterSpacing: "-0.02em" }}>
              {title.split(' ').map((word, i) => (
                <span key={i} className="block">
                  {word}
                  {titleAccent && i === title.split(' ').length - 1 && (
                    <span className="relative" style={{ color: accentColor }}>
                      {titleAccent}
                      <span className="absolute -bottom-1 left-0 w-full h-[3px] rounded-full -z-10 opacity-40" style={{ backgroundColor: accentColor }} />
                    </span>
                  )}
                </span>
              ))}
            </h1>

            {/* Description */}
            {description && (
              <div className="flex flex-col gap-4 max-w-xl">
                <p className="hero-desc leading-relaxed text-white/70 border-l-2 pl-6"
                  style={{ fontSize: "clamp(17px, 1.8vw, 20px)", lineHeight: "1.85", borderColor: `${accentColor}40` }}>
                  {description}
                </p>
                <div className="flex items-center gap-4 pt-4">
                  {cta && (
                    <Link
                      href={cta.href}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-[14px] transition-all"
                      style={{ backgroundColor: accentColor, color: "#0C5402" }}
                    >
                      {cta.label}
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  )}
                  <span className="text-white/40 text-[13px] font-medium uppercase tracking-wider">Read story</span>
                </div>
              </div>
            )}

            {/* Pull quote / highlight */}
            <div className="hidden xl:block mt-8 p-6 rounded-2xl relative overflow-hidden"
              style={{ backgroundColor: "rgba(207,239,84,0.05)", border: "1px solid rgba(207,239,84,0.1)" }}>
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full opacity-10" style={{ backgroundColor: accentColor }} />
              <p className="text-white/80 text-[15px] leading-relaxed font-medium italic max-w-sm relative z-10">
                &quot;Quality isn&apos;t a checkpoint — it&apos;s the foundation of every grain we deliver.&quot;
              </p>
            </div>
          </div>
        </div>

        {/* Right: Image with editorial treatment */}
        <div className="relative xl:w-[45%] h-[320px] sm:h-[400px] xl:h-[480px] overflow-hidden shrink-0">
          {bgImage ? (
            <>
              <img
                src={bgImage}
                alt=""
                aria-hidden
                className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 hover:scale-[1.015]"
              />
              {/* Editorial overlay - subtle */}
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, transparent 40%, rgba(15,32,19,0.4) 100%)" }} />
              {/* Accent corner */}
              <div className="absolute bottom-0 right-0 w-full h-1/2"
                style={{ background: `linear-gradient(135deg, transparent 50%, ${accentColor}08 100%)` }} />
            </>
          ) : (
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #0C5402 0%, #0F2013 100%)" }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 border rounded-full flex items-center justify-center" style={{ borderColor: `${accentColor}30` }}>
                    <span className="text-4xl">🌾</span>
                  </div>
                  <p className="text-white/50 text-[16px] font-medium">Quality in Every Grain</p>
                </div>
              </div>
            </div>
          )}

          {/* Floating label */}
          <div className="absolute bottom-8 left-8 right-8 xl:left-12 xl:bottom-12 flex items-center gap-3 px-5 py-3 rounded-xl backdrop-blur-md"
            style={{ backgroundColor: "rgba(15,32,19,0.85)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: accentColor }} />
            <span className="text-white/90 text-[13px] font-semibold">Live quality monitoring</span>
            <span className="text-white/40 text-[11px] font-medium uppercase tracking-wider">ISO 9001</span>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 h-[40px] overflow-hidden">
        <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-full" fill="white">
          <path d="M0,40 C400,0 1040,0 1440,40 L1440,40 L0,40 Z" />
        </svg>
      </div>
    </section>
  );
}

/**
 * Variant H — Immersive Hero (full-screen, cinematic, minimal UI)
 * Image-first with content floating, great for brand/landing pages
 */
function ImmersiveHero({
  label,
  title,
  titleAccent,
  description,
  bgImage,
  accentColor = "#CFEF54",
  cta,
  secondaryCta,
}: SubPageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#0F2013" }}>
      {/* Full-screen background */}
      <div className="absolute inset-0 z-0">
        {bgImage ? (
          <>
            <img
              src={bgImage}
              alt=""
              aria-hidden
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Multi-stop gradient overlay for depth */}
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, #0F2013 0%, rgba(15,32,19,0.7) 30%, rgba(12,84,2,0.2) 60%, rgba(15,32,19,0.5) 100%)" }} />
            {/* Vignette */}
            <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 200px rgba(0,0,0,0.6)" }} />
          </>
        ) : (
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #0C5402 0%, #0F2013 50%, #1a7a0a 100%)" }}>
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.03]"
              style={{ backgroundImage: "radial-gradient(ellipse at center, transparent 40%, #000 100%)" }} />
          </div>
        )}

        {/* Subtle animated particles */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="absolute w-1 h-1 rounded-full animate-float-slow"
              style={{
                left: `${10 + (i * 12)}%`,
                top: `${20 + (i * 8)}%`,
                backgroundColor: accentColor,
                opacity: 0.15 + (i % 3) * 0.1,
                animationDelay: `${i * 0.8}s`,
                animationDuration: `${12 + i * 2}s`,
              }} />
          ))}
        </div>
      </div>

      {/* Floating content card */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20">
        <div className="w-full max-w-4xl">
          <div className="flex flex-col items-center text-center gap-8 xl:gap-12">
            {/* Top indicator */}
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full backdrop-blur-xl border"
              style={{ backgroundColor: "rgba(15,32,19,0.6)", borderColor: "rgba(255,255,255,0.08)" }}>
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: accentColor }} />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ backgroundColor: accentColor }} />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: accentColor }}>{label}</span>
            </div>

            {/* Main headline - massive, cinematic */}
            <h1 className="hero-title banner-title !text-white leading-[1.0] tracking-tight text-center"
              style={{ fontSize: "clamp(48px, 8vw, 96px)", fontWeight: 700, letterSpacing: "-0.03em", textShadow: "0 4px 40px rgba(0,0,0,0.4)" }}>
              {title.split(' ').map((word, i) => (
                <span key={i} className="block">
                  {word}
                  {titleAccent && i === title.split(' ').length - 1 && (
                    <span className="relative inline" style={{ color: accentColor }}>
                      {' ' + titleAccent}
                    </span>
                  )}
                </span>
              ))}
            </h1>

            {/* Accent line */}
            <div className="flex items-center justify-center gap-3 w-full max-w-md">
              <div className="flex-1 h-px rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }} />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: accentColor, boxShadow: `0 0 20px ${accentColor}` }} />
              <div className="flex-1 h-px rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }} />
            </div>

            {/* Description */}
            {description && (
              <p className="hero-desc leading-relaxed max-w-2xl text-white/80"
                style={{ fontSize: "clamp(18px, 2.2vw, 24px)", lineHeight: "1.75", fontWeight: 300, textShadow: "0 2px 20px rgba(0,0,0,0.3)" }}>
                {description}
              </p>
            )}

            {/* CTA Group - prominent */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
              {cta && (
                <Link
                  href={cta.href}
                  className="group inline-flex items-center gap-3 px-10 py-5 rounded-full font-semibold text-[16px] transition-all duration-300 backdrop-blur-xl border shadow-2xl"
                  style={{
                    backgroundColor: accentColor,
                    color: "#0C5402",
                    borderColor: `${accentColor}40`,
                    boxShadow: `0 25px 50px -20px ${accentColor}50`
                  }}
                >
                  {cta.label}
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-[15px] transition-all duration-300 backdrop-blur-xl border"
                  style={{
                    color: "rgba(255,255,255,0.95)",
                    borderColor: "rgba(255,255,255,0.15)",
                    backgroundColor: "rgba(255,255,255,0.05)"
                  }}
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>

            {/* Bottom trust bar */}
            <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 w-full max-w-3xl border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
              <div className="flex items-center gap-2" style={{ color: accentColor }}>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span className="text-[12px] font-semibold uppercase tracking-wider">Verified Quality</span>
              </div>
              <div className="flex items-center gap-2 text-white/50">
                <span className="text-[12px] font-medium">ISO 9001</span>
                <span className="text-white/30">|</span>
                <span className="text-[12px] font-medium">HACCP</span>
                <span className="text-white/30">|</span>
                <span className="text-[12px] font-medium">GMP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce-slow">
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M19 12l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-[10px] font-medium uppercase tracking-widest">Scroll</span>
      </div>

      <style jsx global>{`
        @keyframes float-slow { 0%, 100% { transform: translateY(0) translateX(0); } 25% { transform: translateY(-30px) translateX(10px); } 50% { transform: translateY(-10px) translateX(-15px); } 75% { transform: translateY(-40px) translateX(5px); } }
        @keyframes bounce-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
        .animate-float-slow { animation: float-slow 20s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 2.5s ease-in-out infinite; }
      `}</style>
    </section>
  );
}

export default function SubPageHero(props: SubPageHeroProps) {
  const { variant = "split", ...rest } = props;

  switch (variant) {
    case "centered":
      return <CenteredHero {...rest} />;
    case "minimal":
      return <MinimalHero {...rest} />;
    case "with-image":
      return <WithImageHero {...rest} />;
    case "with-stats":
      return <WithStatsHero {...rest} />;
    case "premium":
      return <PremiumHero {...rest} />;
    case "editorial":
      return <EditorialHero {...rest} />;
    case "immersive":
      return <ImmersiveHero {...rest} />;
    case "split":
    default:
      return <SplitHero {...rest} />;
  }
}

export { SplitHero, CenteredHero, MinimalHero, WithImageHero, WithStatsHero, PremiumHero, EditorialHero, ImmersiveHero };