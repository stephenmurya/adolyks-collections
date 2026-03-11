'use client';

import React from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';

interface GalleryCardProps {
  image: string;
  name: string;
  category: string;
}

const GalleryCard: React.FC<GalleryCardProps> = ({ image, name, category }) => {
  const whatsappMsg = encodeURIComponent(`Hello Adolyks, I'm interested in the "${name}" from your boutique collection.`);
  
  return (
    <div className="group relative w-full h-full overflow-hidden rounded-xl bg-gray-100">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
        <span className="text-rose-gold text-[10px] tracking-[0.3em] font-sans uppercase mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
          {category}
        </span>
        <h3 className="text-white text-xl font-serif font-bold mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
          {name}
        </h3>
        
        <a
          href={`https://wa.me/234XXXXXXXXXX?text=${whatsappMsg}`}
          className="bg-white text-plum px-4 py-2 rounded-full text-xs font-bold flex items-center justify-center space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150 hover:bg-rose-gold hover:text-white"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>REQUEST AVAILABILITY</span>
        </a>
      </div>

      {/* Decorative Corner Icon */}
      <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <ArrowUpRight className="w-4 h-4 text-white" />
      </div>
    </div>
  );
};

export default GalleryCard;
