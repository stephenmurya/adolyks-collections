import React from 'react';
import ServiceMenuItem from '@/components/ServiceMenuItem';
import { Scissors, Sparkles, Star, Calendar } from 'lucide-react';

const hairServices = [
  { name: "Signature Haircut & Styling", price: "5,000", description: "Precision cutting tailored to your face shape and personal style. Includes wash and blow-dry." },
  { name: "Wig Installation & Customization", price: "15,000", description: "Full frontal or closure installation with bleaching, plucking, and custom styling." },
  { name: "Premium Weaving", price: "8,000", description: "Traditional or invisible part weaving with expert hair protection techniques." },
  { name: "Deep Conditioning Therapy", price: "4,500", description: "Intense moisture treatment for damaged or dry hair using premium organic products." },
];

const nailServices = [
  { name: "Acrylic Full Set + Gel Polish", price: "12,000", description: "Sculpted extensions with long-lasting gel finish and choice of basic nail art." },
  { name: "Luxury Pedicure", price: "7,500", description: "Full spa treatment including exfoliation, massage, and callous removal." },
  { name: "Hard Gel Overlay", price: "10,000", description: "Strengthening overlay for natural nails to prevent breakage and promote growth." },
];

const portfolioImages = [
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1607628779455-3f3004c3eb98?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1634449507616-95ec92c43f3a?q=80&w=1964&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519735817352-ca558d4d26d7?q=80&w=2072&auto=format&fit=crop",
];

export default function SalonPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-off-white">
      {/* Hero Header */}
      <section className="bg-sapphire py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <Scissors className="w-full h-full -rotate-12 translate-x-20" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-2/3 mb-12 md:mb-0">
              <div className="flex items-center space-x-3 mb-6">
                <Sparkles className="text-white w-6 h-6" />
                <span className="font-bold tracking-[0.4em] uppercase text-xs">Premium Beauty & Arts</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight">The Studio <br/>Experience</h1>
              <p className="text-white/70 text-lg leading-relaxed max-w-xl italic">
                "Where artistry meets serenity. Our goal is to ensure every client leaves feeling like the best version of themselves."
              </p>
            </div>
            <div className="md:w-1/3 flex flex-col items-center md:items-end">
              <a 
                href="https://wa.me/234XXXXXXXXXX"
                className="bg-white text-sapphire px-10 py-5 rounded-full font-bold shadow-2xl transition-transform hover:scale-105 flex items-center space-x-3"
              >
                <Calendar className="w-5 h-5" />
                <span>BOOK APPOINTMENT</span>
              </a>
              <p className="text-white/50 text-[10px] mt-4 tracking-widest uppercase">Walk-ins welcome based on availability</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Menu */}
      <section className="max-w-5xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {/* Hair Styling Section */}
          <div>
            <div className="flex items-center space-x-4 mb-12">
              <div className="w-12 h-12 rounded-full bg-sapphire/10 flex items-center justify-center">
                <Scissors className="w-6 h-6 text-sapphire" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-plum">Hair Styling</h2>
            </div>
            <div className="space-y-2">
              {hairServices.map((service, idx) => (
                <ServiceMenuItem key={idx} {...service} />
              ))}
            </div>
          </div>

          {/* Nail Artistry Section */}
          <div>
            <div className="flex items-center space-x-4 mb-12">
              <div className="w-12 h-12 rounded-full bg-rose-gold/10 flex items-center justify-center">
                <Star className="w-6 h-6 text-rose-gold" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-plum">Nail Artistry</h2>
            </div>
            <div className="space-y-2">
              {nailServices.map((service, idx) => (
                <ServiceMenuItem key={idx} {...service} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-plum mb-4">Portfolio Highlights</h2>
            <div className="w-20 h-1 bg-sapphire mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioImages.map((img, idx) => (
              <div key={idx} className="group relative aspect-square overflow-hidden rounded-2xl bg-gray-100">
                <img 
                  src={img} 
                  alt="Service Portfolio" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-sapphire/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Lead Gen */}
      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <div className="border-2 border-dashed border-gray-200 rounded-[3rem] p-12 md:p-20">
          <h2 className="text-3xl font-serif font-bold text-plum mb-6">Ready for your transformation?</h2>
          <p className="text-gray-500 mb-10 leading-relaxed max-w-2xl mx-auto">
            Our master stylists at Trans-Ekulu are ready for you. For complex services like wig customization or major color changes, we recommend a 5-minute WhatsApp consultation first.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a 
              href="https://wa.me/234XXXXXXXXXX"
              className="w-full sm:w-auto bg-sapphire text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-cyan-900/20"
            >
              CHAT WITH A STYLIST
            </a>
            <a 
              href="/visit"
              className="w-full sm:w-auto bg-plum text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-plum/20"
            >
              FIND US AT NIKE LAKE RD
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
