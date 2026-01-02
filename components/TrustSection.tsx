'use client';

import { Star, CheckCircle } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Martinez',
    rating: 5,
    text: 'Outstanding work! The team replaced our entire roof and the quality is exceptional. Professional, on-time, and reasonably priced. Highly recommend!',
    verified: true,
    date: '2 weeks ago',
  },
  {
    name: 'Michael Chen',
    rating: 5,
    text: 'Needed emergency roof repair after a storm. They came out same day and fixed everything perfectly. Great communication throughout the process.',
    verified: true,
    date: '1 month ago',
  },
  {
    name: 'Jennifer Williams',
    rating: 5,
    text: 'Had our fence installed last spring and it still looks brand new. The installation was quick and the crew was very professional. Worth every penny!',
    verified: true,
    date: '3 months ago',
  },
  {
    name: 'David Rodriguez',
    rating: 5,
    text: 'Best roofing contractor in Austin! They handled our insurance claim and made the whole process stress-free. The new roof looks amazing.',
    verified: true,
    date: '2 months ago',
  },
];

export default function TrustSection() {
  return (
    <section id="reviews" className="py-16 md:py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-4">
            Trusted by Austin Homeowners
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See what our customers are saying about their experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg border border-slate-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-deep-navy">{review.name}</h3>
                    {review.verified && (
                      <div className="flex items-center gap-1 text-safety-orange">
                        <CheckCircle size={16} />
                        <span className="text-xs font-medium">Verified Customer</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={i < review.rating ? 'fill-safety-orange text-safety-orange' : 'fill-slate-200 text-slate-200'}
                      />
                    ))}
                  </div>
                </div>
                <span className="text-sm text-slate-500">{review.date}</span>
              </div>
              <p className="text-slate-700 leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.google.com/search?q=austin+roofing+fencing+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-safety-orange font-semibold hover:text-orange-600 transition-colors"
          >
            Read More Reviews on Google
            <Star size={18} className="fill-safety-orange text-safety-orange" />
          </a>
        </div>
      </div>
    </section>
  );
}

