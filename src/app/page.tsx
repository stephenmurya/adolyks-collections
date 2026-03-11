import Link from 'next/link';
import { ShoppingBag, Scissors, ArrowRight, Star, Quote } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Split-Screen Hero */}
      <section className="relative h-screen flex flex-col md:flex-row overflow-hidden">
        {/* Boutique Half */}
        <Link 
          href="/boutique" 
          className="group relative flex-1 h-1/2 md:h-full overflow-hidden flex items-center justify-center transition-all duration-700 md:hover:flex-[1.5]"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"></div>
          <div className="absolute inset-0 bg-plum/60 group-hover:bg-plum/40 transition-colors duration-500"></div>
          <div className="relative z-10 text-center px-6">
            <span className="inline-block px-4 py-1.5 bg-rose-gold text-white text-[10px] font-bold tracking-[0.3em] uppercase mb-4 rounded-full">The Boutique</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">Vibrant <br/>Glamour</h2>
            <div className="flex items-center justify-center space-x-2 text-white group-hover:text-rose-gold transition-colors font-medium">
              <span>EXPLORE COLLECTIONS</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
            </div>
          </div>
          <div className="absolute bottom-10 left-10 md:left-auto md:right-10 flex flex-col items-center md:items-end text-white/50 animate-pulse">
            <ShoppingBag className="w-8 h-8 mb-2" />
          </div>
        </Link>

        {/* Salon Half */}
        <Link 
          href="/salon" 
          className="group relative flex-1 h-1/2 md:h-full overflow-hidden flex items-center justify-center transition-all duration-700 md:hover:flex-[1.5]"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"></div>
          <div className="absolute inset-0 bg-sapphire/60 group-hover:bg-sapphire/40 transition-colors duration-500"></div>
          <div className="relative z-10 text-center px-6">
            <span className="inline-block px-4 py-1.5 bg-white text-sapphire text-[10px] font-bold tracking-[0.3em] uppercase mb-4 rounded-full">The Studio</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">Refined <br/>Grooming</h2>
            <div className="flex items-center justify-center space-x-2 text-white group-hover:text-rose-gold transition-colors font-medium">
              <span>VIEW SERVICES</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
            </div>
          </div>
          <div className="absolute bottom-10 right-10 md:right-auto md:left-10 flex flex-col items-center md:items-start text-white/50 animate-pulse">
            <Scissors className="w-8 h-8 mb-2" />
          </div>
        </Link>

        {/* Center Divider/Logo Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:block pointer-events-none">
          <div className="bg-white p-8 rounded-full shadow-2xl border-4 border-rose-gold/20 flex flex-col items-center justify-center w-40 h-40">
            <span className="text-2xl font-serif font-black text-plum tracking-tighter">ADOLYKS</span>
          </div>
        </div>
      </section>

      {/* Feature Blocks */}
      <section className="py-24 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-rose-gold font-bold tracking-[0.3em] uppercase text-xs">Exclusivity Reimagined</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-plum mt-4">One Destination. Two Worlds.</h2>
            <div className="w-24 h-1 bg-rose-gold mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Boutique Feature */}
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 transition-transform hover:-translate-y-2">
              <div className="bg-plum/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <ShoppingBag className="w-8 h-8 text-plum" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-plum mb-4">Curated Fashion Gallery</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                From high-fashion statement pieces to timeless accessories, our boutique is a handpicked sanctuary for those who appreciate the finer details of style. No mass production. Only curation.
              </p>
              <ul className="space-y-4 mb-10">
                {['Designer Clothing', 'Imported Footwear', 'Premium Totes & Bags', 'Exclusive Accessories'].map((item) => (
                  <li key={item} className="flex items-center text-sm text-gray-700 font-medium">
                    <Star className="w-4 h-4 text-rose-gold mr-3 fill-rose-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/boutique" className="inline-flex items-center font-bold text-plum border-b-2 border-rose-gold pb-1 hover:text-rose-gold transition-colors">
                VISIT THE GALLERY <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>

            {/* Salon Feature */}
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 transition-transform hover:-translate-y-2">
              <div className="bg-sapphire/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Scissors className="w-8 h-8 text-sapphire" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-plum mb-4">Advanced Grooming Studio</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Step into a world of serenity and professional artistry. Our studio offers precision styling and beauty services designed to elevate your personal brand and confidence.
              </p>
              <ul className="space-y-4 mb-10">
                {['Master Hair Styling', 'Wig Customization', 'Nail Artistry', 'Esthetic Services'].map((item) => (
                  <li key={item} className="flex items-center text-sm text-gray-700 font-medium">
                    <Star className="w-4 h-4 text-sapphire mr-3 fill-sapphire" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/salon" className="inline-flex items-center font-bold text-plum border-b-2 border-sapphire pb-1 hover:text-sapphire transition-colors">
                BROWSE THE STUDIO <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-plum text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-5">
           <Quote className="w-96 h-96 -translate-y-12 translate-x-12" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-8">
            {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-5 h-5 text-rose-gold fill-rose-gold mx-0.5" />)}
          </div>
          <p className="text-2xl md:text-3xl font-serif italic mb-10 leading-relaxed">
            "Adolyks isn't just a business; it's a lifestyle. I came for the hair styling and left with a completely refreshed wardrobe. The attention to detail at Nike Lake Road is unmatched in Enugu."
          </p>
          <div>
            <p className="font-bold text-rose-gold tracking-widest uppercase">Chioma A.</p>
            <p className="text-white/50 text-sm">Trans-Ekulu Resident</p>
          </div>
        </div>
      </section>
    </div>
  );
}
