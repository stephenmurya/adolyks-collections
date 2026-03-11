'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Scissors, Menu, X, MessageCircle } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Boutique', href: '/boutique', icon: <ShoppingBag className="w-4 h-4" /> },
    { name: 'Salon', href: '/salon', icon: <Scissors className="w-4 h-4" /> },
    { name: 'Visit & Consult', href: '/visit' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className={`text-2xl font-serif font-bold tracking-tighter ${scrolled ? 'text-plum' : 'text-white'}`}>ADOLYKS</span>
            <span className={`text-[10px] tracking-[0.3em] font-sans -mt-1 ${scrolled ? 'text-sapphire' : 'text-rose-gold'}`}>COLLECTIONS</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-rose-gold ${
                    isActive 
                      ? (scrolled ? 'text-plum font-bold' : 'text-rose-gold') 
                      : (scrolled ? 'text-gray-700' : 'text-white/90')
                  }`}
                >
                  {link.icon && <span>{link.icon}</span>}
                  <span>{link.name}</span>
                </Link>
              );
            })}
            
            <a 
              href="https://wa.me/234XXXXXXXXXX" 
              className="bg-rose-gold hover:bg-rose-gold/90 text-white px-6 py-2.5 rounded-full text-sm font-bold flex items-center space-x-2 transition-transform hover:scale-105 shadow-md shadow-rose-gold/20"
            >
              <MessageCircle className="w-4 h-4" />
              <span>BOOK VIA WHATSAPP</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'text-plum' : 'text-white'} p-2`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute w-full bg-white shadow-2xl transition-all duration-300 ease-in-out ${isOpen ? 'top-full opacity-100' : '-top-[500px] opacity-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 border-t">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-3 text-plum hover:bg-off-white px-3 py-4 rounded-md text-base font-medium border-b border-gray-50"
            >
              {link.icon && <span className="text-sapphire">{link.icon}</span>}
              <span>{link.name}</span>
            </Link>
          ))}
          <div className="pt-4">
            <a 
              href="https://wa.me/234XXXXXXXXXX" 
              className="bg-plum text-white w-full py-4 rounded-xl flex items-center justify-center space-x-3 font-bold shadow-xl"
            >
              <MessageCircle className="w-5 h-5" />
              <span>CHAT ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
