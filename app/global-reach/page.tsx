import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHeroB";
import AnimateIn from "@/components/AnimateIn";

export const metadata = {
  title: "Global Reach | BNK Foods",
  description: "From southern India to international markets — BNK Foods brings the diversity of Indian rice to customers across North America, Europe, the Gulf region and Asia.",
  alternates: { canonical: "/global-reach" },
};

const regions = [
  { name: "North America", detail: "United States & Canada" },
  { name: "Europe", detail: "UK, Germany, France & more" },
  { name: "Gulf Region", detail: "UAE, Saudi Arabia, Qatar & more" },
  { name: "Asia", detail: "Southeast Asia & beyond" },
];

export default function GlobalReachPage() {
  return (
    <main className="subpage">
      <PageHero
        label="Global Reach"
        title="From India"
        titleAccent="to Global Tables."
        description="From southern India to international markets, BNK Foods brings the diversity of Indian rice to customers across North America, Europe, the Gulf region and Asia."
        bgImage="/bkn/subpage/s10.webp"
        stat={{ value: "10+", label: "Countries" }}
      />

      {/* ── Overview ── */}
      <section className="w-full bg-llgreen section-pad">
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

                {/* Regions */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-2">
                  {regions.map((r, i) => (
                    <div key={r.name} className="flex flex-col gap-1 p-3 sm:p-5 rounded-xl border border-[#D0E8C0] bg-white">
                      <span className="text-[15px] sm:text-[17px] font-semibold text-[#0F2013]">{r.name}</span>
                      <span className="text-[13px] sm:text-[14px] text-[#666]">{r.detail}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 mt-2 flex-wrap">
                  <Link href="/contact" className="btn-primary">
                    Partner with BNK Foods
                    <ArrowRight className="w-4 h-4" />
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
                  <Image
                    src="/bkn/subpage/s1.webp"
                    alt="BNK global export map"
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                {/* Stat */}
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
                <Link href="/contact" className="btn-primary">
                  Partner with BNK Foods
                  <ArrowRight className="w-4 h-4" />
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
