'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface FeaturedProduct {
  id: string;
  name: string;
  shortDesc: string;
  capabilities: string[];
  image: string;
  fit: 'cover' | 'contain';
  badge?: string;
  accentColor: string;
  link: string;
}

const products: FeaturedProduct[] = [
  {
    id: 'ferticare',
    name: 'FertiCare',
    shortDesc:
      'Integrated fertility centre management platform connecting patient administration, IVF/ICSI/IUI treatments, embryology labs, OT, and multi-branch financials.',
    capabilities: [
      'Unified Patient Management',
      'IVF & Embryology Lab Workflows',
      'Multi-Branch Financial Control',
    ],
    image: '/images/products/ferticare.png',
    fit: 'contain',
    accentColor: 'rose',
    link: '/products/ferticare',
  },
  {
    id: 'gym-pad',
    name: 'GymPad',
    shortDesc:
      'All-in-one gym management platform connecting member registration, trainer scheduling, session bookings, custom workouts, and diet planning.',
    capabilities: [
      'Structured Session Booking',
      'Up to 3 Trainees Per Session',
      'Personalised Workout & Diet Plans',
    ],
    image: '/fithub.png',
    fit: 'cover',
    accentColor: 'blue',
    link: '/products/gympad',
  },
  {
    id: 'aculabs',
    name: 'AcuLabs',
    shortDesc:
      'Comprehensive laboratory management platform uniting patient registration, test catalogues, sample tracking, result entry, report verification, and billing.',
    capabilities: [
      'Complete Test Order Lifecycle',
      'Structured Result & Review Flows',
      'Connected Lab Billing & History',
    ],
    image: '/images/services/data_analytics.png',
    fit: 'cover',
    accentColor: 'amber',
    link: '/products/aculabs',
  },
  {
    id: 'motorconsult',
    name: 'MotorConsult',
    shortDesc:
      'Centralised workspace being developed to manage motor insurance customer profiles, policy records, renewal monitoring, claims tracking, and commissions.',
    capabilities: [
      'Customer & Policy Administration',
      'Renewal Monitoring & Alerts',
      'Claims & Commission Tracking',
    ],
    image: '/02.jpg',
    fit: 'cover',
    badge: 'In Development',
    accentColor: 'indigo',
    link: '/products/motorconsult',
  },
  {
    id: 'box-care',
    name: 'Box Care',
    shortDesc:
      'Integrated packaging procurement and e-commerce platform uniting standard cartons, custom-printed boxes, interactive 3D sizing, and order tracking.',
    capabilities: [
      'Interactive 3D Box Builder',
      'Find My Size Packaging Search',
      'Artwork-to-Delivery Tracking',
    ],
    image: '/images/products/boxcare.jpg',
    fit: 'contain',
    accentColor: 'emerald',
    link: '/products/boxcare',
  },
  {
    id: 'thai-seyali',
    name: 'Thai Seyali',
    shortDesc:
      'Patient-facing mobile app for ASCAS Fertility Clinic helping patients access appointments, IVF/IUI milestones, prescriptions, and medical reports.',
    capabilities: [
      'Patient Dashboard & Milestones',
      'Medication Reminders & PDFs',
      'English & Tamil Accessibility',
    ],
    image: '/images/products/thai-seyali.png',
    fit: 'contain',
    badge: 'Patient Mobile App',
    accentColor: 'purple',
    link: '/products/thai-seyali',
  },
];

const productColorStyles: Record<
  string,
  {
    card: string;
    imageWrap: string;
    badge: string;
  }
> = {
  rose: {
    card: 'bg-gradient-to-b from-rose-50/75 to-white border-rose-200/80 hover:border-rose-300 hover:shadow-rose-500/10',
    imageWrap: 'bg-white border-rose-200/70',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
  },
  blue: {
    card: 'bg-gradient-to-b from-sky-50/80 to-white border-sky-200/80 hover:border-sky-300 hover:shadow-sky-500/10',
    imageWrap: 'bg-sky-100/60 border-sky-200/60',
    badge: 'bg-sky-100 text-sky-800 border-sky-200',
  },
  purple: {
    card: 'bg-gradient-to-b from-purple-50/75 to-white border-purple-200/80 hover:border-purple-300 hover:shadow-purple-500/10',
    imageWrap: 'bg-white border-purple-200/70',
    badge: 'bg-purple-100 text-purple-800 border-purple-200',
  },
  amber: {
    card: 'bg-gradient-to-b from-amber-50/80 to-white border-amber-200/80 hover:border-amber-300 hover:shadow-amber-500/10',
    imageWrap: 'bg-amber-100/60 border-amber-200/60',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  indigo: {
    card: 'bg-gradient-to-b from-indigo-50/75 to-white border-indigo-200/80 hover:border-indigo-300 hover:shadow-indigo-500/10',
    imageWrap: 'bg-indigo-100/60 border-indigo-200/60',
    badge: 'bg-amber-100 text-amber-900 border-amber-200',
  },
  emerald: {
    card: 'bg-gradient-to-b from-emerald-50/75 to-white border-emerald-200/80 hover:border-emerald-300 hover:shadow-emerald-500/10',
    imageWrap: 'bg-white border-emerald-200/70',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
};

export default function FeaturedProducts() {
  return (
    <section
      id="featured-products"
      className="pt-16 pb-20 bg-gradient-to-b from-white via-sky-50/35 to-white relative"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-cyan-50 text-[#0E7490] border border-cyan-200">
            Featured Products
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Engineered to Solve Complex Industry Problems
          </h2>
          <p className="text-slate-600 text-lg">
            Explore our proprietary software platforms built with modern architectures for clinical workflows, fitness, diagnostics, packaging, and insurance operations.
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
                    className={`relative h-52 w-full rounded-xl mb-5 overflow-hidden border transition-colors duration-300 ${styles.imageWrap}`}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={`${
                        product.fit === 'contain' ? 'object-contain bg-white' : 'object-cover'
                      } transition-transform duration-500 group-hover:scale-105`}
                    />
                  </div>

                  {/* Product Name & Optional Status Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <h3 className="text-xl font-bold text-slate-900 font-sans">
                      {product.name}
                    </h3>
                    {product.badge && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${styles.badge}`}
                      >
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Short Description */}
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {product.shortDesc}
                  </p>

                  {/* Key Capabilities */}
                  <ul className="space-y-1.5 mb-6">
                    {product.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Learn More Button */}
                <Link
                  href={product.link}
                  className="w-full py-3 rounded-xl bg-black hover:bg-neutral-800 text-white border border-black font-semibold text-sm transition-all duration-300 shadow-sm shadow-black/15 flex items-center justify-center gap-1.5"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* View All Products CTA */}
        <div className="mt-14 text-center">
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
