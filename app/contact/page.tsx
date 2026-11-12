"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Mail, ArrowRight, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHeroB";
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
      <PageHero
        label="Contact"
        title="Let's Start a"
        titleAccent="Conversation."
        description="Looking to source quality Indian rice or explore a business partnership with BNK Foods? Our team is ready to understand your requirements and help you find the right solutions for your market."
        bgImage="/bkn/subpage/b1.webp"
      />

      {/* ── Form + Info ── */}
      <section className="w-full bg-llgreen section-pad">
        <div className="section-wid">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-8 xl:gap-12">

            {/* Form */}
            <AnimateIn direction="left">
              <div className="bg-white rounded-2xl p-8 md:p-12 border border-[#E0E8D8] shadow-sm">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
                    <div className="w-20 h-20 rounded-full bg-green flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10">
                        <path d="M5 12l4 4 8-8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h2 className="section-ti text-green">Enquiry Received!</h2>
                    <p className="text-[18px] text-[#555] max-w-md leading-relaxed">
                      Thank you for reaching out to BNK Foods. Our team will review your enquiry and get back to you shortly.
                    </p>
                    <button onClick={() => setSubmitted(false)} className="btn-primary mt-2">
                      Send Another Enquiry
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="section-ti !mb-2">Send Us an Enquiry</h2>
                    <p className="text-[17px] text-[#555] !mb-8">
                      Fill in the form below and our team will get back to you.
                    </p>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] sm:text-[16px] font-semibold text-[#333]">Full Name *</label>
                          <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Your full name"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] focus:outline-none focus:border-green transition-colors" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] sm:text-[16px] font-semibold text-[#333]">Company Name</label>
                          <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Your company name"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] focus:outline-none focus:border-green transition-colors" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] sm:text-[16px] font-semibold text-[#333]">Email Address *</label>
                          <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="your@email.com"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] focus:outline-none focus:border-green transition-colors" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] sm:text-[16px] font-semibold text-[#333]">Phone Number</label>
                          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 234 567 8900"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] focus:outline-none focus:border-green transition-colors" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] sm:text-[16px] font-semibold text-[#333]">Country</label>
                          <input type="text" name="country" value={form.country} onChange={handleChange} placeholder="Your country"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] focus:outline-none focus:border-green transition-colors" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] sm:text-[16px] font-semibold text-[#333]">Enquiry Type</label>
                          <select name="enquiryType" value={form.enquiryType} onChange={handleChange}
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] focus:outline-none focus:border-green transition-colors bg-white">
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
                          <label className="text-[15px] sm:text-[16px] font-semibold text-[#333]">Rice Variety</label>
                          <select name="variety" value={form.variety} onChange={handleChange}
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] focus:outline-none focus:border-green transition-colors bg-white">
                            <option value="">Select variety</option>
                            <option value="thanjavur-ponni">Thanjavur Ponni Raw Rice</option>
                            <option value="white-ponni-boiled">White Ponni Boiled Rice</option>
                            <option value="sona-masoori">Sona Masoori Rice</option>
                            <option value="idly-dosa">Idly / Dosa Rice</option>
                            <option value="jeerakasala">Jeerakasala Rice</option>
                            <option value="palakkadan-matta">Palakkadan Matta Rice</option>
                            <option value="vadi-matta">Vadi Matta Rice</option>
                            <option value="multiple">Multiple Varieties</option>
                          </select>
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[15px] sm:text-[16px] font-semibold text-[#333]">Quantity Required</label>
                          <input type="text" name="quantity" value={form.quantity} onChange={handleChange} placeholder="e.g. 20 MT per month"
                            className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] focus:outline-none focus:border-green transition-colors" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[15px] sm:text-[16px] font-semibold text-[#333]">Message</label>
                        <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                          placeholder="Tell us more about your requirements..."
                          className="border border-[#D0D3C0] rounded-lg px-4 py-3 text-[16px] focus:outline-none focus:border-green transition-colors resize-none" />
                      </div>
                      <button type="submit" className="btn-primary self-start mt-2">
                        Send Enquiry
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </AnimateIn>

            {/* Info sidebar */}
            <div className="flex flex-col gap-6">
              <AnimateIn direction="right" delay={100}>
                <div className="bg-white rounded-2xl p-8 border border-[#E0E8D8] shadow-sm flex flex-col gap-6">
                  <h3 className="text-[20px] font-semibold text-[#0F2013]">Get in Touch</h3>
                  <div className="flex flex-col gap-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#F0F7E8] flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-green" />
                      </div>
                      <div>
                        <span className="block text-[15px] font-semibold text-[#0F2013] mb-1">Registered Office</span>
                        <span className="text-[15px] text-[#555] leading-relaxed">
                          BNK Foods<br />
                          No. 40, Amravati Vinayagar Koil Street,<br />
                          Kamaraj Street, Villupuram,<br />
                          Tamilnadu – 605602, India
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#F0F7E8] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-green" />
                      </div>
                      <div>
                        <span className="block text-[15px] font-semibold text-[#0F2013] mb-1">E-Mail</span>
                        <a href="mailto:exports@bnkgroups.com" className="text-[15px] text-green hover:underline">
                          exports@bnkgroups.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateIn>

              <AnimateIn direction="right" delay={180}>
                <a
                  href="https://wa.me/919047048530"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 bg-[#0F2013] rounded-2xl p-5 sm:p-8 group"
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#CFEF54" }}>
                    <MessageCircle className="w-6 h-6" style={{ color: "#0C5402" }} />
                  </div>
                  <div className="flex-1">
                    <span className="block text-[17px] font-semibold text-white mb-1">WhatsApp</span>
                    <span className="text-[15px]" style={{ color: "rgba(255,255,255,0.6)" }}>+91 90470 48530</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                </a>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
