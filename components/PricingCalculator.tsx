'use client';

import { Calculator, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function PricingCalculator() {
  const [squareFeet, setSquareFeet] = useState('');
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);

  const handleCalculate = () => {
    const sqft = parseFloat(squareFeet);
    if (sqft > 0) {
      // Rough estimate: $5-8 per square foot for roofing
      // This is UI only as specified
      const pricePerSqft = 6.5;
      const estimate = sqft * pricePerSqft;
      setEstimatedPrice(estimate);
    }
  };

  return (
    <section id="quote" className="py-16 md:py-24 bg-gradient-to-br from-deep-navy to-slate-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-safety-orange/20 rounded-full mb-6">
              <Calculator className="w-8 h-8 text-safety-orange" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get an Instant Estimate
            </h2>
            <p className="text-lg text-slate-300">
              Use our quick calculator to get a ballpark estimate for your roofing project
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 md:p-12 border border-white/20">
            <div className="space-y-6">
              <div>
                <label htmlFor="squareFeet" className="block text-lg font-semibold mb-3">
                  How many square feet is your roof?
                </label>
                <div className="flex gap-4">
                  <input
                    type="number"
                    id="squareFeet"
                    value={squareFeet}
                    onChange={(e) => {
                      setSquareFeet(e.target.value);
                      setEstimatedPrice(null);
                    }}
                    placeholder="e.g., 2000"
                    className="flex-1 px-6 py-4 rounded-lg bg-white/20 border border-white/30 text-white placeholder-slate-400 focus:ring-2 focus:ring-safety-orange focus:border-transparent outline-none text-lg"
                  />
                  <button
                    onClick={handleCalculate}
                    className="bg-safety-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors shadow-lg flex items-center gap-2"
                  >
                    Calculate
                    <ArrowRight size={20} />
                  </button>
                </div>
                <p className="text-sm text-slate-400 mt-2">
                  Don't know your roof size? No problem! We'll measure it during your free inspection.
                </p>
              </div>

              {estimatedPrice && (
                <div className="bg-safety-orange/20 border-2 border-safety-orange rounded-lg p-6 mt-6">
                  <p className="text-sm text-slate-300 mb-2">Estimated Range</p>
                  <p className="text-4xl font-bold mb-2">
                    ${estimatedPrice.toLocaleString()}
                  </p>
                  <p className="text-sm text-slate-400">
                    *This is a rough estimate. Final pricing depends on materials, complexity, and current market rates.
                  </p>
                </div>
              )}

              <div className="pt-6 border-t border-white/20">
                <p className="text-center text-slate-300 mb-6">
                  For an accurate quote, schedule your free on-site inspection
                </p>
                <a
                  href="#quote"
                  className="block w-full bg-safety-orange text-white px-6 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors shadow-lg text-center text-lg"
                >
                  Schedule Free Inspection
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

