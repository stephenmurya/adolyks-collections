'use client';

import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Clock, Map as MapIcon, ChevronRight } from 'lucide-react';

export default function VisitPage() {
  const [formType, setFormType] = useState('salon');

  return (
    <div className="pt-24 min-h-screen bg-off-white">
      {/* Hero */}
      <section className="bg-plum pt-20 pb-40 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-rose-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Central Trans-Ekulu</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Visit Adolyks</h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
            Find us on the prestigious Nike Lake Road. Whether you're here for a complete makeover or a wardrobe refresh, we've made finding us simple.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Form & Detailed Info */}
          <div className="space-y-8 order-2 lg:order-1">
            {/* Inquiry Form */}
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100">
              <h2 className="text-3xl font-serif font-bold text-plum mb-8 text-center">Inquiry & Consultations</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Jane Doe"
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-rose-gold/20 focus:border-rose-gold transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+234 ..."
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-rose-gold/20 focus:border-rose-gold transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">I am inquiring about:</label>
                  <select 
                    value={formType}
                    onChange={(e) => setFormType(e.target.value)}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-rose-gold/20 focus:border-rose-gold transition-all outline-none appearance-none"
                  >
                    <option value="salon">Salon Appointment (Hair / Nails)</option>
                    <option value="boutique">Boutique Item (Availability / Sizing)</option>
                    <option value="other">General Inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Your Message</label>
                  <textarea 
                    rows={4}
                    placeholder={formType === 'salon' ? "What services are you looking for?" : "Which item from our gallery caught your eye?"}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-rose-gold/20 focus:border-rose-gold transition-all outline-none"
                  ></textarea>
                </div>

                <button className="w-full bg-plum text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-plum/20 hover:bg-plum/95 transition-all flex items-center justify-center space-x-3 group">
                  <span>SEND INQUIRY</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>

            {/* Quick Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center space-x-4">
                <div className="bg-rose-gold/10 p-4 rounded-2xl">
                  <Phone className="w-6 h-6 text-rose-gold" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Call Us</p>
                  <p className="font-bold text-plum">+234 801 234 5678</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center space-x-4">
                <div className="bg-sapphire/10 p-4 rounded-2xl">
                  <MessageCircle className="w-6 h-6 text-sapphire" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">WhatsApp</p>
                  <p className="font-bold text-plum">Chat Directly Now</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Directions & Map */}
          <div className="space-y-8 order-1 lg:order-2">
            {/* Map Placeholder */}
            <div className="bg-gray-200 h-[400px] md:h-[500px] rounded-[2.5rem] relative overflow-hidden shadow-inner group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-80 group-hover:grayscale-0 transition-all duration-1000"></div>
              <div className="absolute inset-0 bg-plum/10 group-hover:bg-transparent transition-all"></div>
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6 py-4 rounded-2xl shadow-2xl border-4 border-rose-gold flex items-center space-x-4">
                <MapPin className="text-rose-gold w-8 h-8 animate-bounce" />
                <div>
                  <p className="font-black text-plum text-sm">ADOLYKS COLLECTIONS</p>
                  <p className="text-[10px] text-gray-500 font-bold">12 NIKE LAKE ROAD, ENUGU</p>
                </div>
              </div>

              <a 
                href="https://maps.google.com" 
                className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md px-6 py-3 rounded-xl text-xs font-bold text-plum flex items-center space-x-2 border border-gray-100 hover:bg-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapIcon className="w-4 h-4" />
                <span>OPEN IN GOOGLE MAPS</span>
              </a>
            </div>

            {/* Landmark Directions */}
            <div className="bg-off-white p-8 md:p-12 rounded-[2.5rem] border-2 border-dashed border-gray-200">
              <h3 className="text-2xl font-serif font-bold text-plum mb-6 flex items-center">
                <MapPin className="text-rose-gold w-6 h-6 mr-3" />
                Finding Us
              </h3>
              <div className="space-y-6">
                <div className="flex space-x-4">
                  <div className="font-serif font-bold text-rose-gold text-xl w-8 shrink-0">01.</div>
                  <p className="text-gray-600 leading-relaxed">
                    Located along the major <span className="font-bold text-plum">Nike Lake Road</span> artery in Trans-Ekulu.
                  </p>
                </div>
                <div className="flex space-x-4">
                  <div className="font-serif font-bold text-rose-gold text-xl w-8 shrink-0">02.</div>
                  <p className="text-gray-600 leading-relaxed">
                    Just <span className="font-bold text-plum">5 minutes from the Nike Lake Resort</span> junction. Look for our signature plum and gold signage on the left when heading towards Abakpa.
                  </p>
                </div>
                <div className="flex space-x-4">
                  <div className="font-serif font-bold text-rose-gold text-xl w-8 shrink-0">03.</div>
                  <p className="text-gray-600 leading-relaxed">
                    Ample <span className="font-bold text-plum">secure street-front parking</span> available right in front of the boutique and salon entrace.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Massive CTA */}
      <section className="bg-plum py-24 px-4 overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex flex-col items-center relative z-10">
          <h2 className="text-white text-3xl md:text-5xl font-serif font-bold text-center mb-10 max-w-3xl leading-tight">
            Prefer to book or inquire <span className="text-rose-gold">instantly</span> via chat?
          </h2>
          <a 
            href="https://wa.me/234XXXXXXXXXX"
            className="group bg-rose-gold text-white px-12 py-8 rounded-[2rem] font-bold text-2xl md:text-4xl shadow-2xl flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8 hover:bg-rose-gold/90 transition-all hover:scale-105"
          >
            <div className="bg-white/20 p-4 rounded-2xl group-hover:bg-white/30 transition-colors">
              <MessageCircle className="w-12 h-12 md:w-16 md:h-16" />
            </div>
            <span>CHAT ON WHATSAPP</span>
          </a>
          <p className="text-white/40 text-xs mt-10 tracking-[0.5em] uppercase font-bold">Immediate response during business hours</p>
        </div>
      </section>
    </div>
  );
}
