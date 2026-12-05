"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PageHeroProps {
  label: string;
  title: string;
  titleAccent: string;
  description: string;
  bgImage?: string;
  sectionBg?: string;
  stat?: { value: string; label: string };
  accentColor?: string;
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function PageHero({
  label,
  title,
  titleAccent,
  description,
  bgImage,
  sectionBg,
  stat,
  accentColor = "#CFEF54",
  cta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <section className="subpage-hero relative isolate w-full overflow-hidden">
      <Image
        src={sectionBg || "/bkn/subpage/sub-banner01.webp"}
        alt=""
        aria-hidden
        fill
        priority
        sizes="100vw"
        className="subpage-hero__background-image"
      />
      <div aria-hidden className="subpage-hero__background-overlay pointer-events-none absolute inset-0" />
      <div aria-hidden className="subpage-hero__glow pointer-events-none absolute inset-0" />

      <div className="subpage-hero__grid section-wid relative z-10">
        <div className="subpage-hero__content flex flex-col items-start">
          <nav
            aria-label="Breadcrumb"
            className="hero-breadcrumb mb-7 flex items-center gap-3 text-[13px] font-medium text-black/55"
          >
            <Link href="/" className="transition-colors hover:text-black">
              Home
            </Link>
            <span aria-hidden="true" className="text-black/30">/</span>
            <span style={{ color: "#0C5402" }}>{label}</span>
          </nav>

          <span className="subpage-hero__eyebrow mb-6 inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accentColor, boxShadow: `0 0 16px ${accentColor}99` }}
            />
            {label}
          </span>

          <h1 className="subpage-hero__title banner-title">
            <span className="block">{title}</span>
            <span className="block" style={{ color: "#0C5402" }}>{titleAccent}</span>
          </h1>

          <p className="subpage-hero__description mt-6 max-w-xl text-[18px] leading-[1.6] text-black sm:leading-[1.5] xl:text-[22px]">
            {description}
          </p>

          {(cta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {cta && (
                <Link
                  href={cta.href}
                  className="subpage-hero__button btn-red inline-flex min-h-12 items-center justify-center gap-2 !font-semibold !text-[16px] sm:!text-[18px] lg:!text-[18px] 2xl:!text-[20px] !py-3 !px-6 sm:!px-5 xl:!px-[30px] text-center transition-transform hover:-translate-y-0.5"
                >
                  {cta.label}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="btn-red-outline inline-flex min-h-12 items-center justify-center gap-2 !bg-[#fff] !text-[16px] sm:!text-[18px] xl:!text-[20px] !font-semibold !py-2.5 !px-6 sm:!px-5 xl:!px-[30px] text-center"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}

          {stat && (
            <div className="subpage-hero__stat mt-8 flex items-center gap-4 border-l-2 pl-4" style={{ borderColor: "#0C5402" }}>
              <span className="text-3xl font-semibold tracking-tight text-[#111] sm:text-4xl">{stat.value}</span>
              <span className="max-w-32 text-[11px] font-semibold uppercase leading-snug tracking-[0.14em] text-black/55">
                {stat.label}
              </span>
            </div>
          )}
        </div>

        <div className="subpage-hero__visual relative">
          {/* Brand motif from the logo — accent at the top-right of the frame */}
          <img
            src="/bkn/our-story-vector-2.png"
            alt=""
            aria-hidden
            className="pointer-events-none absolute -right-9 -top-7 z-0 w-36 -scale-x-100 sm:-right-12 sm:-top-9 sm:w-52"
          />

          {/* Secondary vector — bottom-left, outside the frame so the photo stays untouched */}
          <img
            src="/bkn/our-story-vector-3.png"
            alt=""
            aria-hidden
            className="pointer-events-none absolute -bottom-8 -left-10 z-0 w-40 opacity-90 sm:-bottom-10 sm:-left-14 sm:w-60"
          />

          <div className="subpage-hero__frame relative z-10 h-full w-full overflow-hidden">
            {bgImage ? (
              <Image
                src={bgImage}
                alt=""
                aria-hidden
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="subpage-hero__image object-cover"
              />
            ) : (
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-green-800 to-[#0b1a11]" />
            )}
            <div aria-hidden="true" className="subpage-hero__image-shade absolute inset-0" />
            <div
              className="subpage-hero__image-mark absolute right-5 top-5 flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-md sm:right-6 sm:top-6"
              style={{ borderColor: `${accentColor}55`, backgroundColor: "rgba(8, 24, 14, 0.42)", color: accentColor }}
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
              BNK Foods
            </div>

            {stat && (
              <div className="subpage-hero__image-stat absolute bottom-5 left-5 flex items-center gap-4 rounded-2xl border border-white/15 bg-[#0b1a11]/65 px-5 py-4 backdrop-blur-lg sm:bottom-7 sm:left-7">
                <span className="text-3xl font-semibold tracking-tight text-white">{stat.value}</span>
                <span className="max-w-28 text-[10px] font-semibold uppercase leading-snug tracking-[0.14em] text-white/65">
                  {stat.label}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
