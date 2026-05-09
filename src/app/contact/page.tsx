"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "air",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Navbar />
      
      <section className="pt-24 pb-16 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <span className="text-blue-400 font-medium text-sm uppercase tracking-wider">Contact Us</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2">
              Get a Free Quote
            </h1>
            <p className="text-slate-400 text-lg mt-4 max-w-2xl mx-auto">
              Fill out the form below and our team will get back to you within 24 hours with a competitive quote.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-navy-700 rounded-2xl p-8 animate-slide-in-left">
              {submitted ? (
                <div className="text-center py-12 animate-scale-in">
                  <div className="w-16 h-16 mx-auto bg-green-500 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-4">Thank You!</h2>
                  <p className="text-slate-400 mb-6">
                    We received your inquiry. Our team will contact you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="animate-fade-in-up delay-100">
                      <label className="block text-white font-medium mb-2">Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:scale-105 transition-all duration-300"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="animate-fade-in-up delay-200">
                      <label className="block text-white font-medium mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:scale-105 transition-all duration-300"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="animate-fade-in-up delay-300">
                      <label className="block text-white font-medium mb-2">Company</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:scale-105 transition-all duration-300"
                        placeholder="Company Inc."
                      />
                    </div>
                    <div className="animate-fade-in-up delay-400">
                      <label className="block text-white font-medium mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:scale-105 transition-all duration-300"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div className="animate-fade-in-up delay-500">
                    <label className="block text-white font-medium mb-2">Service Type *</label>
                    <select
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-xl text-white focus:outline-none focus:border-blue-500 focus:scale-105 transition-all duration-300"
                    >
                      <option value="air">Air Freight</option>
                      <option value="ocean">Ocean Freight</option>
                      <option value="road">Road Freight</option>
                      <option value="warehousing">Warehousing</option>
                      <option value="customs">Customs Clearance</option>
                      <option value="express">Express Delivery</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="animate-fade-in-up delay-600">
                    <label className="block text-white font-medium mb-2">Message *</label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:scale-105 transition-all duration-300 resize-none"
                      placeholder="Tell us about your shipment..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
                  >
                    Get Your Free Quote
                  </button>
                </form>
              )}
            </div>

            {/* Info */}
            <div className="space-y-8">
              {/* Office Locations */}
              <div className="bg-navy-700 rounded-2xl p-8 animate-slide-in-right hover:scale-105 transition-transform duration-300">
                <h3 className="text-xl font-bold text-white mb-6">Global Headquarters</h3>
                <div className="space-y-4 text-slate-400">
                  <p>123 Logistics Plaza</p>
                  <p>New York, NY 10001</p>
                  <p>United States</p>
                </div>
                <div className="pt-6 border-t border-navy-600 mt-6">
                  <p className="text-white font-medium">+1 (800) 555-VELOX</p>
                  <p className="text-slate-400">info@veloxlogistics.com</p>
                </div>
              </div>

              {/* Regional Offices */}
              <div className="bg-navy-700 rounded-2xl p-8 animate-slide-in-right delay-200 hover:scale-105 transition-transform duration-300">
                <h3 className="text-xl font-bold text-white mb-6">Regional Offices</h3>
                <div className="space-y-4">
                  {[
                    { city: "London", address: "45 Canary Wharf, London E14 5AB" },
                    { city: "Singapore", address: "1 Raffles Place, Singapore 048616" },
                    { city: "Dubai", address: "Dubai Logistics City, UAE" },
                    { city: "Shanghai", address: "Shanghai Tower, China" },
                  ].map((office, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-navy-600 last:border-0 hover:translate-x-2 transition-transform duration-300 cursor-pointer group">
                      <span className="text-white font-medium group-hover:text-blue-400 transition-colors">{office.city}</span>
                      <span className="text-slate-400 text-sm">{office.address}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support */}
              <div className="bg-navy-700 rounded-2xl p-8 animate-slide-in-right delay-300 hover:scale-105 transition-transform duration-300">
                <h3 className="text-xl font-bold text-white mb-4">24/7 Support</h3>
                <p className="text-slate-400 mb-4">
                  Our dedicated support team is available around the clock for urgent inquiries.
                </p>
                <div className="flex items-center gap-3 text-blue-400">
                  <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                  <span>Live chat available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}