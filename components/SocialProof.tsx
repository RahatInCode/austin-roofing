'use client';

import { Award } from 'lucide-react';

export default function SocialProof() {
  const logos = [
    { name: 'GAF Certified', icon: Award },
    { name: 'Better Business Bureau', icon: Award },
    { name: 'Angie\'s List', icon: Award },
    { name: 'HomeAdvisor', icon: Award },
    { name: 'Google Guaranteed', icon: Award },
  ];

  return (
    <section className="bg-slate-50 py-8 border-y border-slate-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-8 md:gap-16 overflow-hidden">
          {/* Scrolling Marquee Effect */}
          <div className="flex items-center gap-8 md:gap-16 scroll-marquee">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-deep-navy flex-shrink-0"
              >
                <logo.icon className="w-6 h-6 text-safety-orange" />
                <span className="font-semibold text-sm md:text-base whitespace-nowrap">
                  {logo.name}
                </span>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {logos.map((logo, index) => (
              <div
                key={`duplicate-${index}`}
                className="flex items-center gap-2 text-deep-navy flex-shrink-0"
              >
                <logo.icon className="w-6 h-6 text-safety-orange" />
                <span className="font-semibold text-sm md:text-base whitespace-nowrap">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

