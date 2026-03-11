import React from 'react';
import GalleryCard from '@/components/GalleryCard';
import { ShoppingBag, ArrowRight } from 'lucide-react';

const boutiqueItems = [
  { id: 1, name: "The Trans-Ekulu Two-Piece", category: "Apparel", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1974&auto=format&fit=crop" },
  { id: 2, name: "Imported Leather Totes", category: "Accessories", image: "https://images.unsplash.com/photo-1548036230-ee40a17c33aa?q=80&w=2069&auto=format&fit=crop" },
  { id: 3, name: "Velvet Night Stilletos", category: "Footwear", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2080&auto=format&fit=crop" },
  { id: 4, name: "Silk Wrap Collection", category: "Apparel", image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=2070&auto=format&fit=crop" },
  { id: 5, name: "Gold-Plated Statement Belt", category: "Accessories", image: "https://images.unsplash.com/photo-1624222247344-550fb8ec97ed?q=80&w=2070&auto=format&fit=crop" },
  { id: 6, name: "Autumn Breeze Blazer", category: "Apparel", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2036&auto=format&fit=crop" },
  { id: 7, name: "Midnight Clutch Bag", category: "Accessories", image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=2071&auto=format&fit=crop" },
  { id: 8, name: "Crystal Embellished Pumps", category: "Footwear", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1964&auto=format&fit=crop" },
];

export default function BoutiquePage() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Header */}
      <section className="bg-plum py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-rose-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Editorial Curation</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">The Style Gallery</h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
            Explore our curated selection of high-fashion apparel and accessories. Every piece at Adolyks is chosen for its character, quality, and timeless appeal.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 mb-20">
        <div className="bg-white p-4 rounded-3xl shadow-2xl border border-gray-100">
          <div className="masonry-grid">
            {boutiqueItems.map((item) => (
              <div key={item.id} className="masonry-item">
                <GalleryCard 
                  name={item.name}
                  category={item.category}
                  image={item.image}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-5xl mx-auto px-4 py-20 text-center">
        <div className="bg-off-white rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-gold to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center">
            <ShoppingBag className="w-12 h-12 text-plum mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-plum mb-4">Seen something you love?</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Our inventory changes rapidly. Message us now to check size availability or to reserve an item for your visit.
            </p>
            <a 
              href="https://wa.me/234XXXXXXXXXX"
              className="bg-plum text-white px-10 py-4 rounded-full font-bold flex items-center space-x-3 hover:bg-plum/90 transition-all shadow-xl shadow-plum/20"
            >
              <span>INQUIRE VIA WHATSAPP</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
