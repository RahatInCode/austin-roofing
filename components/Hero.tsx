'use client';

import React, { useState } from 'react';
import { Phone, Mail, Calendar } from 'lucide-react';

export default function Hero() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="relative bg-gradient-to-br from-deep-navy via-slate-800 to-deep-navy text-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Column - Headline */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Expert Roofing & Fencing in Austin
            </h1>
            <p className="text-xl md:text-2xl text-slate-200">
              24-Hour Emergency Service Available
            </p>
            <p className="text-lg text-slate-300">
              Trusted by thousands of Austin homeowners. GAF Certified professionals delivering 
              premium roofing and fencing solutions with unmatched quality and service.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+15125551234"
                className="bg-safety-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center gap-2 shadow-xl text-lg"
              >
                <Phone size={20} />
                Call Now
              </a>
            </div>
          </div>

          {/* Right Column - Free Estimate Form */}
          <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-deep-navy mb-2">
              Get Your Free Estimate
            </h2>
            <p className="text-slate-600 mb-6">
              Fill out the form below and we'll contact you within 24 hours.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-deep-navy mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-safety-orange focus:border-transparent outline-none transition"
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-deep-navy mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-safety-orange focus:border-transparent outline-none transition"
                  placeholder="(512) 555-1234"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-deep-navy mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-safety-orange focus:border-transparent outline-none transition"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-deep-navy mb-1">
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-safety-orange focus:border-transparent outline-none transition resize-none"
                  placeholder="Tell us about your roofing or fencing project..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-safety-orange text-white px-6 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors shadow-lg text-lg flex items-center justify-center gap-2"
              >
                <Calendar size={20} />
                Request Free Estimate
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

