'use client';

import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-deep-navy">Austin Roofing & Fencing</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-deep-navy hover:text-safety-orange transition-colors">
              Services
            </a>
            <a href="#reviews" className="text-deep-navy hover:text-safety-orange transition-colors">
              Reviews
            </a>
            <a href="#about" className="text-deep-navy hover:text-safety-orange transition-colors">
              About
            </a>
            <a href="#contact" className="text-deep-navy hover:text-safety-orange transition-colors">
              Contact
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+15125551234"
              className="bg-safety-orange text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center gap-2 shadow-lg"
            >
              <Phone size={18} />
              Click to Call
            </a>
            <a
              href="#quote"
              className="bg-deep-navy text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-slate-700 transition-colors"
            >
              Get Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-deep-navy"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <a
              href="#services"
              className="block text-deep-navy hover:text-safety-orange transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#reviews"
              className="block text-deep-navy hover:text-safety-orange transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Reviews
            </a>
            <a
              href="#about"
              className="block text-deep-navy hover:text-safety-orange transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#contact"
              className="block text-deep-navy hover:text-safety-orange transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
            <a
              href="tel:+15125551234"
              className="block bg-safety-orange text-white px-6 py-3 rounded-lg font-semibold text-center hover:bg-orange-600 transition-colors"
            >
              <Phone size={18} className="inline mr-2" />
              Click to Call
            </a>
            <a
              href="#quote"
              className="block bg-deep-navy text-white px-6 py-3 rounded-lg font-semibold text-center hover:bg-slate-700 transition-colors"
            >
              Get Quote
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

