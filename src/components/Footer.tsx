import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Instagram, Facebook, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-plum text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex flex-col">
              <span className="text-3xl font-serif font-bold tracking-tighter text-white">ADOLYKS</span>
              <span className="text-xs tracking-[0.4em] font-sans -mt-1 text-rose-gold">COLLECTIONS</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Vibrant glamour and refined grooming. Experience the ultimate fusion of luxury fashion and premium beauty in the heart of Trans-Ekulu.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-rose-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-rose-gold transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-rose-gold font-bold mb-6 tracking-wider text-sm uppercase">Quick Links</h3>
            <ul className="space-y-4 text-sm text-white/70">
              <li><Link href="/boutique" className="hover:text-white transition-colors">The Style Gallery (Boutique)</Link></li>
              <li><Link href="/salon" className="hover:text-white transition-colors">The Studio (Salon)</Link></li>
              <li><Link href="/visit" className="hover:text-white transition-colors">Location & Hours</Link></li>
              <li><Link href="/visit" className="hover:text-white transition-colors">Book a Consultation</Link></li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h3 className="text-rose-gold font-bold mb-6 tracking-wider text-sm uppercase">Operating Hours</h3>
            <div className="space-y-4 text-sm text-white/70">
              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-rose-gold mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-white mb-1">The Boutique</p>
                  <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-sapphire mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-white mb-1">The Salon</p>
                  <p>Mon - Sat: 8:00 AM - 7:00 PM</p>
                  <p>Sun: 12:00 PM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-rose-gold font-bold mb-6 tracking-wider text-sm uppercase">Find Us</h3>
            <div className="space-y-4 text-sm text-white/70">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-rose-gold mt-1 shrink-0" />
                <p>12 Nike Lake Road, Trans-Ekulu, Enugu, Nigeria</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-rose-gold shrink-0" />
                <p>+234 (0) 800 ADOLYKS</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-rose-gold shrink-0" />
                <p>hello@adolyks.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Adolyks Collections & Salon. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
