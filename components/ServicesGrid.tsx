'use client';

import { Home, Building2, Droplets, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Residential Roofing',
    description: 'Expert installation, repair, and replacement for Austin homes. We use premium materials and proven techniques to protect your investment.',
    icon: Home,
    features: ['Shingle Replacement', 'Tile & Metal Roofing', 'Leak Repair', 'Roof Inspection'],
  },
  {
    title: 'Commercial Fencing',
    description: 'Durable, secure fencing solutions for businesses. From chain-link to ornamental, we deliver quality that lasts.',
    icon: Building2,
    features: ['Chain-Link Fencing', 'Privacy Fences', 'Ornamental Iron', 'Security Gates'],
  },
  {
    title: 'Gutter Installation',
    description: 'Protect your property with professional gutter systems. Proper drainage prevents costly water damage and foundation issues.',
    icon: Droplets,
    features: ['Seamless Gutters', 'Gutter Guards', 'Downspout Installation', 'Gutter Cleaning'],
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-4">
            Our Premium Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive roofing and fencing solutions for residential and commercial properties in Austin
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border-2 border-slate-200 rounded-xl p-8 hover:border-safety-orange hover:shadow-xl transition-all duration-300 group"
            >
              <div className="bg-safety-orange/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-safety-orange/20 transition-colors">
                <service.icon className="w-8 h-8 text-safety-orange" />
              </div>
              <h3 className="text-2xl font-bold text-deep-navy mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-slate-700">
                    <div className="w-2 h-2 bg-safety-orange rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#quote"
                className="inline-flex items-center gap-2 text-safety-orange font-semibold hover:gap-3 transition-all group-hover:text-orange-600"
              >
                Get Quote
                <ArrowRight size={18} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

