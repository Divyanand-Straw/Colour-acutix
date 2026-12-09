'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    id: 'hospital-management',
    name: 'MedCare HMS',
    image: '/images/services/healthcare.png',
    accentColor: 'rose',
    link: '/products#clinic-cms',
  },
  {
    id: 'gym-pad',
    name: 'GymPad Ecosystem',
    image: '/fithub.png',
    accentColor: 'blue',
    link: '/products/gympad',
  },
  {
    id: 'ferticare',
    name: 'FertiCare Suite',
    image: '/images/products/ferticare.png',
    fit: 'contain' as const,
    accentColor: 'purple',
    link: '/products/ferticare',
  },
  {
    id: 'laboratory-information',
    name: 'Laboratory LIS',
    image: '/images/services/data_analytics.png',
    accentColor: 'amber',
    link: '/products/aculabs',
  },
  {
    id: 'ai-automation',
    name: 'Acutix AI Platform',
    image: '/images/services/ai_automation.png',
    accentColor: 'indigo',
    link: '/services',
  },
  {
    id: 'box-care',
    name: 'BoxCare',
    image: '/images/products/boxcare.jpg',
    accentColor: 'emerald',
    link: '/products/boxcare',
  },
];

const productColorStyles: Record<
  string,
  {
    card: string;
    imageWrap: string;
  }
> = {
  rose: {
    card: 'bg-gradient-to-b from-rose-50/75 to-white border-rose-200/80 hover:border-rose-300 hover:shadow-rose-500/10',
    imageWrap: 'bg-rose-100/60 border-rose-200/60',
  },
  blue: {
    card: 'bg-gradient-to-b from-sky-50/80 to-white border-sky-200/80 hover:border-sky-300 hover:shadow-sky-500/10',
    imageWrap: 'bg-sky-100/60 border-sky-200/60',
  },
  purple: {
    card: 'bg-gradient-to-b from-purple-50/75 to-white border-purple-200/80 hover:border-purple-300 hover:shadow-purple-500/10',
    imageWrap: 'bg-purple-100/60 border-purple-200/60',
  },
  amber: {
    card: 'bg-gradient-to-b from-amber-50/80 to-white border-amber-200/80 hover:border-amber-300 hover:shadow-amber-500/10',
    imageWrap: 'bg-amber-100/60 border-amber-200/60',
  },
  indigo: {
    card: 'bg-gradient-to-b from-indigo-50/75 to-white border-indigo-200/80 hover:border-indigo-300 hover:shadow-indigo-500/10',
    imageWrap: 'bg-indigo-100/60 border-indigo-200/60',
  },
  emerald: {
    card: 'bg-gradient-to-b from-emerald-50/75 to-white border-emerald-200/80 hover:border-emerald-300 hover:shadow-emerald-500/10',
    imageWrap: 'bg-emerald-100/60 border-emerald-200/60',
  },
};

export default function FeaturedProducts() {
  return (
    <section className="pt-12 pb-16 bg-gradient-to-b from-white via-sky-50/35 to-white relative">
      <div className="container mx-auto px-4 max-w-7xl">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-cyan-50 text-[#0E7490] border border-cyan-200">
            Proprietary B2B Products
          </span>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Engineered to Solve Complex Industry Problems
          </h3>
          <p className="text-slate-600 text-lg">
            Explore our state-of-the-art enterprise software platforms built with modern architectures for performance, security, and scalability.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const styles = productColorStyles[product.accentColor] ?? productColorStyles.blue;
            return (
              <div
                key={product.id}
                className={`group relative flex flex-col justify-between rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl overflow-hidden ${styles.card}`}
              >
                <div>
                  {/* Product Image */}
                  <div
                    className={`relative h-52 w-full rounded-xl mb-5 overflow-hidden border transition-colors duration-300 ${
                      'fit' in product && product.fit === 'contain'
                        ? 'bg-white border-purple-200/80'
                        : styles.imageWrap
                    }`}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={`${
                        'fit' in product && product.fit === 'contain'
                          ? 'object-contain bg-white'
                          : 'object-cover'
                      } transition-transform duration-500 group-hover:scale-105`}
                    />
                  </div>

                  {/* Product Name */}
                  <h4 className="text-xl font-bold text-slate-900 font-sans mb-5">
                    {product.name}
                  </h4>
                </div>

                {/* Action Button */}
                <Link
                  href={product.link}
                  className="w-full py-3 rounded-xl bg-black hover:bg-neutral-800 text-white border border-black font-semibold text-sm transition-all duration-300 shadow-sm shadow-black/15 flex items-center justify-center gap-1.5"
                >
                  View Product
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* View All Products CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-black text-white font-semibold hover:bg-neutral-800 transition-all duration-300 shadow-lg shadow-black/15"
          >
            View All Products
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
