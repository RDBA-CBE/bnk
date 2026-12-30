import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Package, Scale, Sprout, Tag } from "lucide-react";
import {
  products,
  productExtraDetails,
  defaultPackSizes,
  defaultPackaging,
  packingOptionsById,
} from "@/lib/products";
import ExploreVarietiesCarousel from "@/components/ExploreVarietiesCarousel";
import ProductPackingShowcase from "@/components/ProductPackingShowcase";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const details = productExtraDetails[product.id] ?? {
    packSizes: defaultPackSizes,
    packaging: defaultPackaging,
  };

  const relatedProducts = products.filter((p) => p.id !== product.id);

  return (
    <main className="subpage min-h-screen bg-white text-[#111]">
      {/* Hero Section — matches subpage light-green aesthetic */}
      <section className="relative overflow-hidden bg-[#F4F8EF] border-b border-[#E2EBD5] pt-8 pb-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: "url('/bkn/banner-bg.png')" }}
        />
        <div className="section-wrap px-[5%] relative z-10">
          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-[#555] mb-4">
            <Link href="/" className="hover:text-[#0C5402] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/our-products" className="hover:text-[#0C5402] transition-colors">
              Our Products
            </Link>
            <span>/</span>
            <span className="text-[#0C5402] font-semibold">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left: Copy & CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span
                  className="px-3.5 py-1 rounded-full text-xs font-bold tracking-wide uppercase"
                  style={{ backgroundColor: product.tagBg, color: product.tagColor }}
                >
                  {product.tag}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#0C5402] border border-[#C8DFC0]">
                  BNK-{product.code}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F0F7E8] text-[#0C5402] border border-[#C8DFC0] uppercase tracking-wider">
                  {product.category}
                </span>
              </div>

              <h1 className="section-ti !text-[#0F2013] mb-5">
                {product.name}
              </h1>

              <p className="hero-desc text-[#111] leading-relaxed max-w-2xl mb-6">
                {product.intro}
              </p>
              <a
                href="/bkn/download/bnk-brochure.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center justify-center gap-2 !px-6 !py-3 !text-[16px] sm:!text-[18px] xl:!text-[20px] !font-semibold w-fit"
              >
                Download Brochure
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Right: Original Product Image */}
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
              <Image
                src={product.image}
                alt={product.name}
                width={380}
                height={380}
                className="object-contain w-full max-w-[360px] h-auto drop-shadow-2xl transition-transform duration-500 ease-out hover:scale-105"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Specs Strip */}
      <section className="py-8 border-b border-[#EEF4E8] bg-white">
        <div className="section-wrap px-[5%] grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F0F7E8] text-[#0C5402] flex items-center justify-center shrink-0">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#666] uppercase tracking-wider">Origin</p>
              <p className="font-semibold text-sm text-[#111] mt-0.5">{product.origin}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F0F7E8] text-[#0C5402] flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#666] uppercase tracking-wider">Grain Type</p>
              <p className="font-semibold text-sm text-[#111] mt-0.5">{product.grain}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F0F7E8] text-[#0C5402] flex items-center justify-center shrink-0">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#666] uppercase tracking-wider">Category</p>
              <p className="font-semibold text-sm text-[#111] mt-0.5">{product.category}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F0F7E8] text-[#0C5402] flex items-center justify-center shrink-0">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#666] uppercase tracking-wider">Pack Range</p>
              <p className="font-semibold text-sm text-[#111] mt-0.5">
                {packingOptionsById[product.id]
                  ? `${packingOptionsById[product.id][0].label} – ${packingOptionsById[product.id][packingOptionsById[product.id].length - 1].label}`
                  : "Custom Pack Sizes"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Grid */}
      <section className="py-14 bg-[#FAFBF7]">
        <div className="section-wrap px-[5%] grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Features, Pack Sizes, Packaging */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white rounded-2xl border border-[#E2EBD5] p-6 md:p-7">
            <h2 className="subpage-h4 !text-[#0C5402] !mb-4">Key Features</h2>
            <ul className="flex flex-col gap-3">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#CFEF54] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#0C5402] stroke-[3]" />
                  </span>
                  <span className="subpage-card-description text-[#222] leading-relaxed">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-[#E2EBD5] p-6 md:p-7">
            <h2 className="subpage-h4 !text-[#0C5402] !mb-4">
              Available Pack Sizes
            </h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {(packingOptionsById[product.id]
                ? packingOptionsById[product.id].map((opt) => opt.label)
                : details.packSizes
              ).map((size) => (
                <span
                  key={size}
                  className="px-3.5 py-1.5 rounded-full bg-[#F7FAF4] border border-[#C8DFC0] text-sm font-semibold text-[#0C5402]"
                >
                  {size}
                </span>
              ))}
            </div>
            {packingOptionsById[product.id] && (
              <ProductPackingShowcase
                productName={product.name}
                fallbackImage={product.image}
                packingOptions={packingOptionsById[product.id]}
              />
            )}
          </div>

          <div className="bg-white rounded-2xl border border-[#E2EBD5] p-6 md:p-7">
            <h2 className="subpage-h4 !text-[#0C5402] !mb-4">Packaging</h2>
            <p className="subpage-card-description text-[#333] leading-relaxed">
              {details.packaging}
            </p>
          </div>

          <div className="bg-[#0C5402] text-white rounded-2xl p-6 md:p-7 flex flex-col justify-between flex-1">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#CFEF54] mb-2">
                Bulk & Private Label
              </p>
              <h3 className="subpage-h4 !text-white mb-2">
                Custom Export Supply
              </h3>
              <p className="subpage-card-description !text-white/85 leading-relaxed mb-5">
                Available for bulk container orders and custom private-label branding tailored to your target market.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#CFEF54] hover:underline w-fit"
            >
              Request Export Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Nutritional Information */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-2xl border border-[#E2EBD5] p-6 md:p-8 h-full">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h2 className="subpage-h4 !text-[#0C5402]">
                Nutritional Information
              </h2>
              <span className="text-xs font-medium text-[#666] bg-[#F7FAF4] px-3 py-1 rounded-full border border-[#E2EBD5]">
                Per Serving
              </span>
            </div>

            {details.nutrition ? (
              <>
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {["Energy", "Protein", "Total Carbohydrate"].map((key) => {
                    const item = details.nutrition?.find((r) => r.nutrient === key);
                    if (!item) return null;
                    return (
                      <div
                        key={key}
                        className="rounded-xl bg-[#F4F8EF] border border-[#E2EBD5] p-3 text-center"
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0C5402]">
                          {key === "Total Carbohydrate" ? "Carbs" : key}
                        </p>
                        <p className="text-base md:text-lg font-bold text-[#111] mt-0.5">
                          {item.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E8EFE0]">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-[#F0F7E8] text-[#0C5402] border-b border-[#D8E8CC]">
                      <th className="py-3 px-4 font-bold">Nutrient</th>
                      <th className="py-3 px-4 font-bold">Value</th>
                      <th className="py-3 px-4 font-bold text-right">% Daily Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {details.nutrition.map((row, idx) => (
                      <tr
                        key={row.nutrient}
                        className={`border-b border-[#EEF4E8] last:border-0 ${
                          idx % 2 === 1 ? "bg-[#FAFBF8]" : "bg-white"
                        }`}
                      >
                        <td className="py-2.5 px-4 font-medium text-[#222]">
                          {row.nutrient}
                        </td>
                        <td className="py-2.5 px-4 text-[#222]">{row.value}</td>
                        <td className="py-2.5 px-4 text-[#555] text-right">
                          {row.percent}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              </>
            ) : (
              <div className="rounded-xl bg-[#F7FAF4] border border-[#E2EBD5] p-6 text-sm text-[#555]">
                Nutritional information for this variety will be updated soon.
              </div>
            )}
          </div>
        </div>
        </div>
      </section>

      {/* Related Products */}
      <ExploreVarietiesCarousel products={relatedProducts} />
    </main>
  );
}
