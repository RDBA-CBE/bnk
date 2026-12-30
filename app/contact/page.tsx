"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Mail, ArrowRight, MessageCircle } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "",
    country: "", enquiryType: "", variety: "", quantity: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error ?? "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="subpage">

      {/* ── HERO ── */}
      <section className="subpage-hero relative w-full overflow-hidden" style={{ backgroundColor: "#F1FFF1", minHeight: "clamp(380px,44vw,560px)" }}>
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: "radial-gradient(circle, #0F4D25 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div aria-hidden className="pointer-events-none absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full opacity-[0.10]"
          style={{ background: "radial-gradient(circle, #0F4D25 0%, transparent 65%)" }} />

        <div className="section-wid relative z-10 flex flex-col xl:flex-row items-center gap-10 xl:gap-0"
          style={{ paddingTop: "clamp(3rem,6vw,5rem)", paddingBottom: "clamp(3rem,6vw,5rem)" }}>

          {/* LEFT */}
          <div className="flex flex-col gap-5 xl:w-[55%] xl:pr-16 shrink-0">
            <div className="hero-breadcrumb flex items-center gap-2 text-[#4A544A] text-[14px] font-medium">
              <Link href="/" className="hover:text-[#0F4D25] transition-colors">Home</Link>
              <span>/</span>
              <span style={{ color: "#0F4D25" }}>Contact</span>
            </div>

            <span className="hero-label inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "rgba(15,77,37,0.08)", color: "#0F4D25", border: "1px solid rgba(15,77,37,0.2)" }}>
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#0F4D25" }} />
              Contact Us
            </span>

            <h1 className="hero-title banner-title text-[#111] leading-tight">
              Let&apos;s Start a{" "}
              <span style={{ color: "#0F4D25" }}>Conversation</span>
            </h1>

            <p className="hero-desc text-[#111] leading-relaxed max-w-xl">
              Looking to source quality Indian rice or explore a business partnership with BNK Foods? Our team is ready to understand your requirements and help you find the right solutions for your market.
            </p>

            <div className="flex flex-wrap gap-4 mt-1">
              <a href="#enquiry" className="btn-primary inline-flex items-center gap-2">
                Send an Enquiry <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://wa.me/919047048500" target="_blank" rel="noopener noreferrer"
                className="btn-red-outline inline-flex items-center justify-center gap-2 !border-[#C5C4C4] !bg-white !px-6 !py-2.5 !text-[16px] sm:!text-[18px] xl:!text-[20px] !text-[#111] transition-colors hover:!bg-[#F7F7F7]">
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* RIGHT — contact info cards */}
          <div className="xl:flex-1 w-full xl:w-auto flex flex-col gap-4">
            {/* Address */}
            <div className="hidden hero-contact-card rounded-2xl p-6 flex items-start gap-4"
              style={{ backgroundColor: "rgba(255,255,255,0.78)", border: "1px solid rgba(15,77,37,0.16)" }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#0F4D25" }}>
                <MapPin className="w-5 h-5" style={{ color: "#fff" }} />
              </div>
              <div>
                <span className="hero-contact-label block subpage-caption font-bold mb-2" style={{ color: "#0F4D25" }}>Registered Office</span>
                <span className="subpage-card-description hero-contact-value text-[#111] leading-relaxed text-[18px]">
                  BNK Foods<br />
                  No. 40, Amravati Vinayagar Koil Street,<br />
                  Kamaraj Street, Villupuram,<br />
                  Tamil Nadu – 605602, India
                </span>
              </div>
            </div>

            {/* Email + WhatsApp row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a href="mailto:exports@bnkgroups.com"
                className="hero-contact-card rounded-2xl p-5 flex items-center gap-4 group transition-colors"
                style={{ backgroundColor: "rgba(255,255,255,0.78)", border: "1px solid rgba(15,77,37,0.16)" }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#0F4D25" }}>
                  <Mail className="w-5 h-5" style={{ color: "#fff" }} />
                </div>
                <div>
                  <span className="hero-contact-label block subpage-caption font-bold mb-1" style={{ color: "#0F4D25" }}>E-Mail</span>
                  <span className="subpage-card-description hero-contact-value text-[#111] group-hover:text-[#0F4D25] transition-colors text-[18px]">exports@bnkgroups.com</span>
                </div>
              </a>
              <a href="https://wa.me/919047048500" target="_blank" rel="noopener noreferrer"
                className="hero-contact-card rounded-2xl p-5 flex items-center gap-4 group transition-colors"
                style={{ backgroundColor: "rgba(255,255,255,0.78)", border: "1px solid rgba(15,77,37,0.16)" }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#0F4D25" }}>
                  <MessageCircle className="w-5 h-5" style={{ color: "#fff" }} />
                </div>
                <div>
                  <span className="hero-contact-label block subpage-caption font-bold mb-1" style={{ color: "#0F4D25" }}>WhatsApp</span>
                  <span className="subpage-card-description hero-contact-value text-[#111] group-hover:text-[#0F4D25] transition-colors text-[18px]">+91 90470 48500</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[40px] overflow-hidden">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-full" fill="white">
            <path d="M0,40 C360,0 1080,0 1440,40 L1440,40 L0,40 Z" />
          </svg>
        </div>
      </section>

      {/* ── Form + Sidebar ── */}
      <section id="enquiry" className="w-full bg-white section-pad">
        <div className="section-wid">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-8 xl:gap-12">

            {/* Form */}
            <AnimateIn direction="left">
              <div className="bg-[#F8FFF7] rounded-2xl p-8 md:p-10 border border-[#E0E8D8]">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
                    <div className="w-20 h-20 rounded-full bg-green flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10">
                        <path d="M5 12l4 4 8-8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h2 className="section-ti text-green">Enquiry Received!</h2>
                    <p className="subpage-card-description leading-relaxed text-[#555] max-w-md text-[18px]">
                      Thank you for reaching out to BNK Foods. Our team will review your enquiry and get back to you shortly.
                    </p>
                    <button onClick={() => setSubmitted(false)} className="btn-primary mt-2 inline-flex items-center gap-2">
                      Send Another Enquiry <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="section-ti mb-2">Send Us an Enquiry</h2>
                    <p className="subpage-card-description text-[#555] mb-8 text-[18px]">Fill in the form below and our team will get back to you.</p>

                    {serverError && (
                      <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700">{serverError}</div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] font-semibold text-[#333]">Full Name *</label>
                          <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Your full name"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] bg-white focus:outline-none focus:border-[#0C5402] transition-colors" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] font-semibold text-[#333]">Company Name</label>
                          <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Your company name"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] bg-white focus:outline-none focus:border-[#0C5402] transition-colors" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] font-semibold text-[#333]">Email Address *</label>
                          <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="your@email.com"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] bg-white focus:outline-none focus:border-[#0C5402] transition-colors" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] font-semibold text-[#333]">Phone Number</label>
                          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 234 567 8900"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] bg-white focus:outline-none focus:border-[#0C5402] transition-colors" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] font-semibold text-[#333]">Country</label>
                          <input type="text" name="country" value={form.country} onChange={handleChange} placeholder="Your country"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] bg-white focus:outline-none focus:border-[#0C5402] transition-colors" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] font-semibold text-[#333]">Enquiry Type</label>
                          <select name="enquiryType" value={form.enquiryType} onChange={handleChange}
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] bg-white focus:outline-none focus:border-[#0C5402] transition-colors">
                            <option value="">Select enquiry type</option>
                            <option value="bulk-supply">Bulk Supply</option>
                            <option value="private-label">Private Label</option>
                            <option value="distributorship">Distributorship</option>
                            <option value="sample-request">Sample Request</option>
                            <option value="general">General Enquiry</option>
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] font-semibold text-[#333]">Rice Variety</label>
                          <select name="variety" value={form.variety} onChange={handleChange}
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] bg-white focus:outline-none focus:border-[#0C5402] transition-colors">
                            <option value="">Select variety</option>
                            <option value="thanjavur-ponni-raw">Thanjavur Ponni Raw Rice</option>
                            <option value="thanjavur-white-ponni-boiled">Thanjavur White Ponni Boiled Rice</option>
                            <option value="sona-masoori">Sona Masoori Rice</option>
                            <option value="idly-dosa">Idly / Dosa Rice</option>
                            <option value="jeerakasala">Jeerakasala Rice</option>
                            <option value="palakkadan-matta">Palakkadan Matta Rice</option>
                            <option value="vadi-matta">Vadi Matta Rice</option>
                            <option value="multiple">Multiple Varieties</option>
                          </select>
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] font-semibold text-[#333]">Quantity Required</label>
                          <input type="text" name="quantity" value={form.quantity} onChange={handleChange} placeholder="e.g. 20 MT per month"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] bg-white focus:outline-none focus:border-[#0C5402] transition-colors" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[15px] font-semibold text-[#333]">Message</label>
                        <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                          placeholder="Tell us more about your requirements..."
                          className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] bg-white focus:outline-none focus:border-[#0C5402] transition-colors resize-none" />
                      </div>
                      <button type="submit" disabled={loading} className="btn-primary self-start mt-2 inline-flex items-center gap-2">
                        {loading ? "Sending…" : "Send Enquiry"}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </AnimateIn>

            {/* Sidebar */}
            <div className="flex flex-col gap-5">

              {/* Get in Touch card */}
              <AnimateIn direction="right" delay={80}>
                <div className="rounded-2xl border border-[#E0E8D8] overflow-hidden">
                  <div className="px-7 py-5 border-b border-[#E0E8D8]" style={{ backgroundColor: "#0F2013" }}>
                    <h3 className="subpage-h4 !text-white">Get in Touch</h3>
                  </div>
                  <div className="flex flex-col gap-0 bg-white">
                    {/* Address */}
                    <div className="hidden flex items-start gap-4 px-7 py-6 border-b border-[#E0E8D8]">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: "#F0F7E8" }}>
                        <MapPin className="w-4 h-4" style={{ color: "#0C5402" }} />
                      </div>
                      <div>
                        <span className="block subpage-caption font-bold text-[#0C5402] mb-2">Registered Office</span>
                        <address className="subpage-card-description not-italic leading-relaxed text-[#555] text-[16px]">
                          BNK Foods<br />
                          No. 40, Amravati Vinayagar Koil Street,<br />
                          Kamaraj Street, Villupuram,<br />
                          Tamil Nadu – 605602<br />
                          India
                        </address>
                      </div>
                    </div>
                    {/* Email */}
                    <a href="mailto:exports@bnkgroups.com"
                      className="flex items-center gap-4 px-7 py-5 border-b border-[#E0E8D8] hover:bg-[#F8FFF7] transition-colors group">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#F0F7E8" }}>
                        <Mail className="w-4 h-4" style={{ color: "#0C5402" }} />
                      </div>
                      <div>
                        <span className="block subpage-caption font-bold text-[#0C5402] mb-1">E-Mail</span>
                        <span className="subpage-card-description text-[#0C5402] group-hover:underline text-[16px]">exports@bnkgroups.com</span>
                      </div>
                    </a>
                    {/* WhatsApp */}
                    <a href="https://wa.me/919047048500" target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-4 px-7 py-5 hover:bg-[#F8FFF7] transition-colors group">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#F0F7E8" }}>
                        <MessageCircle className="w-4 h-4" style={{ color: "#0C5402" }} />
                      </div>
                      <div>
                        <span className="block subpage-caption font-bold text-[#0C5402] mb-1">WhatsApp</span>
                        <span className="subpage-card-description text-[#0C5402] group-hover:underline text-[16px]">+91 90470 48500</span>
                      </div>
                    </a>
                  </div>
                </div>
              </AnimateIn>

              {/* WhatsApp CTA */}
              <AnimateIn direction="right" delay={160}>
                <a href="https://wa.me/919047048500" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl p-6 group transition-colors"
                  style={{ backgroundColor: "#0F2013" }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#CFEF54" }}>
                    <MessageCircle className="w-6 h-6" style={{ color: "#0C5402" }} />
                  </div>
                  <div className="flex-1">
                    <span className="block subpage-h5-light font-semibold mb-0.5">Chat on WhatsApp</span>
                    <span className="text-[14px]" style={{ color: "rgba(255,255,255,0.75)" }}>+91 90470 48500</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                </a>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── Map ── */}
      <section className="hidden w-full" style={{ backgroundColor: "#F8FFF7" }}>
        <div className="section-wid py-0">
          <AnimateIn direction="up">
            <div className="rounded-2xl overflow-hidden border border-[#D0E8C0]" style={{ height: "clamp(280px,40vw,480px)" }}>
              <iframe
                title="BNK Foods Registered Office"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.5!2d79.4936!3d11.9401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5361b3b3b3b3b3%3A0x0!2sAmravati+Vinayagar+Koil+Street%2C+Villupuram%2C+Tamil+Nadu+605602!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </AnimateIn>
        </div>
        {/* bottom padding */}
        <div className="section-wid pb-12" />
      </section>

    </main>
  );
}
