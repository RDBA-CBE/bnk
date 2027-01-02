"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { markets, useMarket } from "@/components/MarketContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/our-story" },
  { label: "Our Products", href: "/our-products" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Quality", href: "/quality" },
  { label: "Global reach", href: "/global-reach" },
  { label: "Private Label", href: "/private-label" },
];

const Header = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [marketOpen, setMarketOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { market, setMarket } = useMarket();
  const selectedMarket =
    markets.find((option) => option.id === market) ?? markets[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`w-full sticky top-0 z-30 transition-all duration-300 ${
          scrolled ? "shadow-md bg-white/95 backdrop-blur-sm py-2" : "bg-white py-3 lg:py-3.5"
        }`}
      >
        <div className="section-wid flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <img src="/bkn/logo.png" alt="BNK Logo" className="h-14 sm:h-16 lg:h-[88px] xl:h-[96px] w-auto object-contain" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden [@media(min-width:1400px)]:flex items-center gap-5 2xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`flex items-center gap-2 text-[16px] transition-colors !font-normal 2xl:text-[18px] ${
                  isActive(link.href) ? "text-green" : "text-[#000]"
                }`}
              >
                {isActive(link.href) && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0C5402] shrink-0" />
                )}
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              className="relative"
              onKeyDown={(event) => {
                if (event.key === "Escape") setMarketOpen(false);
              }}
            >
              <button
                type="button"
                aria-label={`Select market. Current market: ${selectedMarket.label}`}
                aria-haspopup="menu"
                aria-expanded={marketOpen}
                aria-controls="header-market-menu"
                onClick={() => setMarketOpen((open) => !open)}
                className="inline-flex h-[42px] items-center gap-2 rounded border border-[#D8DED3] bg-white px-3 text-sm font-semibold text-[#0F2013] transition-colors hover:bg-[#F6F9F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4D25]"
              >
                <Image
                  src={selectedMarket.icon}
                  alt=""
                  width={24}
                  height={24}
                  unoptimized
                  className="h-5 w-5 shrink-0 object-contain"
                />
                <span>{selectedMarket.label}</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>

              {marketOpen && (
                <div
                  id="header-market-menu"
                  role="menu"
                  aria-label="Choose a market"
                  className="absolute right-0 top-full z-50 mt-2 min-w-36 overflow-hidden rounded border border-[#E0E8D8] bg-white p-1 shadow-lg"
                >
                  {markets.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={market === option.id}
                      onClick={() => {
                        setMarket(option.id);
                        setMarketOpen(false);
                      }}
                      className={`flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm transition-colors ${
                        market === option.id
                          ? "bg-[#F1F7E8] font-semibold text-[#0C5402]"
                          : "text-[#222] hover:bg-[#F6F9F3]"
                      }`}
                    >
                      <Image
                        src={option.icon}
                        alt=""
                        width={24}
                        height={24}
                        unoptimized
                        className="h-5 w-5 shrink-0 object-contain"
                      />
                      <span>{option.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden shrink-0 [@media(min-width:1400px)]:flex">
              <a
                href="/contact"
                className="btn-header inline-flex items-center gap-2 transition-colors hover:bg-[#568D00]"
              >
                Connect With Us
                <span aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
              </a>
            </div>

            <button
              className="[@media(min-width:1400px)]:hidden flex flex-col gap-1.5 p-1"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="block h-0.5 w-6 bg-gray-700" />
              <span className="block h-0.5 w-6 bg-gray-700" />
              <span className="block h-0.5 w-6 bg-gray-700" />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white z-50 shadow-2xl flex flex-col p-8 gap-2 transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="shrink-0"
            aria-label="BNK home"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/bkn/logo.png"
              alt=""
              width={220}
              height={80}
              className="h-12 w-auto object-contain"
            />
          </Link>
          <button
            className="shrink-0 p-1"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <X className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        <nav className="flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 text-[17px] font-normal transition-colors ${
                isActive(link.href) ? "text-green" : "text-gray-700 hover:text-gray-900"
              }`}
            >
              {isActive(link.href) && (
                <span className="w-2.5 h-2.5 rounded-full bg-[#0C5402] shrink-0" />
              )}
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href="/contact"
          className="btn-primary inline-flex items-center gap-2 transition-colors mt-auto hover:bg-[#568D00]"
          onClick={() => setMenuOpen(false)}
        >
          Connect With Us
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </>
  );
};

export default Header;
