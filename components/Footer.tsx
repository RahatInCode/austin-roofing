'use client';

import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-deep-navy text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Business Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Austin Roofing & Fencing</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-safety-orange mt-1 flex-shrink-0" />
                <p className="text-slate-300">
                  1234 Main Street<br />
                  Austin, TX 78701
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-safety-orange flex-shrink-0" />
                <a href="tel:+15125551234" className="text-slate-300 hover:text-safety-orange transition-colors">
                  (512) 555-1234
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-safety-orange flex-shrink-0" />
                <a href="mailto:info@austinroofing.com" className="text-slate-300 hover:text-safety-orange transition-colors">
                  info@austinroofing.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-slate-300 hover:text-safety-orange transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-slate-300 hover:text-safety-orange transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#quote" className="text-slate-300 hover:text-safety-orange transition-colors">
                  Get Quote
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-300 hover:text-safety-orange transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Map Placeholder */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Find Us</h4>
            <div className="bg-slate-700 rounded-lg overflow-hidden" style={{ aspectRatio: '16/9' }}>
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-600 to-slate-800">
                <div className="text-center p-4">
                  <MapPin className="w-12 h-12 text-safety-orange mx-auto mb-2" />
                  <p className="text-slate-300 text-sm">
                    Google Maps Embed<br />
                    <span className="text-xs">1234 Main Street, Austin, TX</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-safety-orange transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-safety-orange transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-safety-orange transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
            <p className="text-slate-400 text-sm text-center">
              © {new Date().getFullYear()} Austin Roofing & Fencing. All rights reserved. | Licensed & Insured
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

