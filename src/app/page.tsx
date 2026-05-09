import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-navy-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, #3B82F6 2px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                Trusted by 500+ Companies Worldwide
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Logistics that <span className="text-blue-400 animate-pulse">moves</span> at the speed of business
              </h1>
              <p className="text-lg text-slate-400 mb-8 max-w-lg">
                End-to-end freight solutions engineered for speed, reliability, and visibility. 
                From pickup to door — we deliver.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="px-8 py-4 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30 text-center btn-animate">
                  Get a Free Quote
                </Link>
                <Link href="#services" className="px-8 py-4 border border-slate-600 hover:border-white text-white font-semibold rounded-xl transition-all duration-300 hover:bg-white/5 text-center">
                  Explore Services
                </Link>
              </div>
            </div>
            
            {/* Hero Visual */}
            <div className="relative hidden lg:block animate-fade-in delay-300">
              <div className="relative w-full aspect-square max-w-lg mx-auto animate-float">
                {/* Globe/Network Visual */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl animate-pulse-glow"></div>
                <svg className="relative w-full h-full animate-spin-slow" viewBox="0 0 400 400" fill="none">
                  {/* World map simplified */}
                  <circle cx="200" cy="200" r="120" stroke="#334155" strokeWidth="1" fill="none" />
                  <circle cx="200" cy="200" r="80" stroke="#334155" strokeWidth="1" fill="none" />
                  <circle cx="200" cy="200" r="40" stroke="#334155" strokeWidth="1" fill="none" />
                  <line x1="80" y1="200" x2="320" y2="200" stroke="#3B82F6" strokeWidth="2" />
                  <line x1="200" y1="80" x2="200" y2="320" stroke="#3B82F6" strokeWidth="2" />
                  
                  {/* Shipping routes */}
                  <path d="M120 180 Q 160 120, 200 200" stroke="#3B82F6" strokeWidth="2" fill="none" opacity="0.7" />
                  <path d="M200 200 Q 260 240, 300 160" stroke="#60A5FA" strokeWidth="2" fill="none" opacity="0.7" />
                  <path d="M180 250 Q 200 280, 280 280" stroke="#93C5FD" strokeWidth="2" fill="none" opacity="0.7" />
                  
                  {/* Connection points */}
                  <circle cx="140" cy="150" r="8" fill="#3B82F6" className="animate-pulse" />
                  <circle cx="280" cy="130" r="8" fill="#3B82F6" className="animate-pulse delay-200" />
                  <circle cx="260" cy="280" r="8" fill="#60A5FA" className="animate-pulse delay-400" />
                  <circle cx="120" cy="220" r="8" fill="#60A5FA" className="animate-pulse delay-300" />
                  <circle cx="300" cy="200" r="8" fill="#93C5FD" className="animate-pulse delay-500" />
                  
                  {/* Lightning bolt */}
                  <path d="M195 170 L 215 170 L 200 200 L 220 200 L 190 240 L 200 210 L 180 210 Z" fill="#FBBF24" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "150+", label: "Countries Served" },
              { number: "50K+", label: "Monthly Shipments" },
              { number: "99.2%", label: "On-Time Delivery" },
              { number: "24/7", label: "Customer Support" },
            ].map((stat, i) => (
              <div key={i} className="text-center group hover:scale-110 transition-transform duration-300">
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{stat.number}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-400 font-medium text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              Complete Logistics Solutions
            </h2>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              From air freight to last-mile delivery — we've got every aspect of your supply chain covered.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                ),
                title: "Air Freight",
                desc: "Express air cargo services globally. Time-critical shipments delivered with priority handling."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                ),
                title: "Ocean Freight",
                desc: "Cost-effective sea cargo for large volumes. FCL and LCL options available worldwide."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                  </svg>
                ),
                title: "Road Freight",
                desc: "Reliable trucking across regions. Full truckload and less-than-truckload services."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                ),
                title: "Warehousing",
                desc: "Secure storage and distribution centers. Inventory management with real-time tracking."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                ),
                title: "Customs Clearance",
                desc: "Full customs brokerage services. Documentation, compliance, and duty optimization."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Express Delivery",
                desc: "Same-day and next-day delivery options. For urgent shipments within metropolitan areas."
              },
            ].map((service, i) => (
              <div key={i} className="group p-8 bg-navy-800 rounded-2xl border border-navy-700 hover:border-blue-500 transition-all duration-300 service-card">
                <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 mb-6 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">{service.title}</h3>
                <p className="text-slate-400 group-hover:text-slate-300 transition-colors">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-24 bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-blue-400 font-medium text-sm uppercase tracking-wider">Why Velox</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-6">
                Logistics built for the modern world
              </h2>
              <p className="text-slate-400 mb-8">
                We combine cutting-edge technology with decades of logistics expertise to deliver 
                solutions that are faster, smarter, and more reliable than traditional carriers.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Real-Time Tracking", desc: "Live visibility into your shipments 24/7" },
                  { title: "Dedicated Support", desc: "Personal account managers for every client" },
                  { title: "Competitive Rates", desc: "Best-in-class pricing with no hidden fees" },
                  { title: "Global Network", desc: "Partners in 150+ countries worldwide" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group hover:translate-x-2 transition-transform duration-300">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-blue-400 group-hover:scale-110 transition-all duration-300">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-white font-semibold group-hover:text-blue-400 transition-colors">{item.title}</div>
                      <div className="text-slate-400 text-sm">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-navy-700 rounded-2xl p-8 hover:scale-105 transition-transform duration-300">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "🔒", title: "Secure" },
                    { icon: "📦", title: "Insured" },
                    { icon: "⚡", title: "Fast" },
                    { icon: "🌍", title: "Global" },
                  ].map((item, i) => (
                    <div key={i} className="bg-navy-800 rounded-xl p-6 text-center group hover:bg-navy-600 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                      <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                      <div className="text-white font-semibold">{item.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-navy-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to streamline your logistics?
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Get a competitive quote within 24 hours. No commitment required.
          </p>
          <Link href="/contact" className="inline-block px-10 py-5 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30">
            Get Your Free Quote
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}