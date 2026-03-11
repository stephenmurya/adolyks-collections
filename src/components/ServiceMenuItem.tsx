import React from 'react';
import { Sparkles } from 'lucide-react';

interface ServiceMenuItemProps {
  name: string;
  price: string;
  description: string;
}

const ServiceMenuItem: React.FC<ServiceMenuItemProps> = ({ name, price, description }) => {
  return (
    <div className="py-4 border-b border-gray-100 group transition-all duration-300 hover:pl-2">
      <div className="flex justify-between items-baseline mb-1">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-3 h-3 text-sapphire opacity-0 group-hover:opacity-100 transition-opacity" />
          <h4 className="font-serif font-bold text-plum text-lg">{name}</h4>
        </div>
        <div className="flex-grow border-b border-dotted border-gray-300 mx-4 h-px opacity-50"></div>
        <span className="font-sans font-bold text-sapphire text-sm shrink-0">Starting at ₦{price}</span>
      </div>
      <p className="text-gray-500 text-sm leading-relaxed max-w-xl italic">
        {description}
      </p>
    </div>
  );
};

export default ServiceMenuItem;
