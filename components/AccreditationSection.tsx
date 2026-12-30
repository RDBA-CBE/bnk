import Image from "next/image";
import { ArrowRight } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";

const certificates = [
  {
    title: "FSSAI License",
    subtitle: "Food Safety & Standards Authority of India",
    validity: "Valid 2026 – 2027",
    img: "/bkn/certificate/FSSAI_Licence_First_Page.png",
    href: "/bkn/certificate/FSSAI%20LICENCE%20VAF%2026-27.pdf",
  },
  {
    title: "APEDA Certificate",
    subtitle: "Agricultural & Processed Food Products Export",
    validity: "Valid 2026 – 2031",
    img: "/bkn/certificate/APEDA_First_Page.png",
    href: "/bkn/certificate/VAF%20APEDA%20CERTIFICATE%20%202026-31.pdf",
  },
  {
    title: "Spices Board Certificate",
    subtitle: "Spices Board of India Registration",
    validity: "Certified Exporter",
    img: "/bkn/certificate/Spices_Board_First_Page.png",
    href: "/bkn/certificate/VAF%20-%20Spices%20Board%20Certificate.pdf",
  },
  {
    title: "Status Holder Certificate",
    subtitle: "Ministry of Commerce & Industry",
    validity: "Official Recognition",
    img: "/bkn/certificate/Status_Holder_First_Page.png",
    href: "/bkn/certificate/VILLAGE%20AGRO%20Status%20Holder%20Certificate%20Letter.pdf",
  },
];

export default function AccreditationSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FAFBF7] border-y border-[#E2EBD5]">
      <div className="section-wrap px-[5%]">
        <AnimateIn direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="section-label-sec">ACCREDITATION &amp; CERTIFICATIONS</p>
              <h2 className="section-ti !text-[#0F2013]">
                Certified for <span className="text-green">Global Standards</span>
              </h2>
            </div>
            <p className="subpage-body text-[#444] max-w-xl leading-relaxed">
              Our operations and exports are backed by recognized Indian and international food safety, agricultural, and trade certifications.
            </p>
          </div>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert) => (
            <a
              key={cert.title}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl border border-[#E2EBD5] overflow-hidden flex flex-col justify-between hover:border-[#0C5402]/50 hover:shadow-lg transition-all duration-300"
            >
              <div>
                <div className="relative h-52 w-full bg-[#F4F8EF] border-b border-[#E2EBD5] overflow-hidden">
                  <Image
                    src={cert.img}
                    alt={cert.title}
                    width={400}
                    height={520}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/95 text-[#0C5402] border border-[#C8DFC0] shadow-sm">
                    {cert.validity}
                  </span>
                </div>
                <div className="p-5 pb-0">
                  <h3 className="subpage-h4 text-[#111] group-hover:text-[#0C5402] transition-colors mb-1.5">
                    {cert.title}
                  </h3>
                  <p className="subpage-card-description text-[#555] leading-relaxed mb-4">
                    {cert.subtitle}
                  </p>
                </div>
              </div>
              <div className="px-5 py-4 border-t border-[#F0F4EA] flex items-center justify-between text-sm font-semibold text-[#0C5402]">
                <span>View Certificate</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
