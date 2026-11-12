import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHeroB";
import AnimateIn from "@/components/AnimateIn";

export const metadata = {
  title: "Private Label | BNK Foods",
  description: "At BNK Foods, we help businesses develop private-label rice products that reflect their brand identity and meet their target market's needs.",
  alternates: { canonical: "/private-label" },
};

const whyPoints = [
  "Consistent product quality",
  "Support for market expansion",
  "Efficient order fulfilment",
  "Flexible product & packaging options",
  "Market expertise",
  "Flexible MOQs",
];

export default function PrivateLabelPage() {
  return (
    <main className="subpage">
      <PageHero
        label="Private Label"
        title="Your Brand."
        titleAccent="Our Expertise."
        description="At BNK Foods, we help businesses develop private-label rice products that reflect their brand identity and meet their target market's needs."
        bgImage="/bkn/subpage/p2.webp"
      />

      {/* ── Overview ── */}
      <section className="w-full bg-llgreen section-pad">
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
              <div className="flex flex-col gap-6">
                {/* Pack images */}
                <div className="grid grid-cols-2 gap-4">
                  {["/bkn/subpage/p1.webp", "/bkn/subpage/p2.webp", "/bkn/subpage/p1.webp", "/bkn/subpage/p2.webp"].map((src, i) => (
                    <div key={i} className="bg-[#FAF7EA] rounded-xl p-4 flex items-center justify-center aspect-square">
                      <img src={src} alt={`BNK private label pack ${i + 1}`} className="w-full h-full object-contain" />
                    </div>
                  ))}
                </div>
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
                  <Link href="/contact" className="btn-primary">
                    Get a Quote
                    <ArrowRight className="w-4 h-4" />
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
                  <div
                    key={point}
                    className="flex items-center gap-4 py-5 px-2"
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.07)" : undefined }}
                  >
                    <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#CFEF54" }}>
                      <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3">
                        <path d="M5 12l4 4 8-8" stroke="#0C5402" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-[16px] font-medium text-white">{point}</span>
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
