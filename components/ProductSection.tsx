'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Activity,
  Hospital,
  HeartPulse,
  CheckCircle2,
  ArrowRight,
  Car,
  Package,
  Beaker,
  Smartphone,
} from 'lucide-react';
import DeviceShowcase from '@/components/products/DeviceShowcase';

const products = [
  {
    id: 'ferticare',
    name: 'FertiCare',
    icon: <HeartPulse className="w-9 h-9 text-rose-500" />,
    tagline: 'Fertility Centre Management Platform',
    shortDesc:
      'An integrated fertility centre management platform connecting patient administration, IVF/ICSI/IUI treatment workflows, embryology laboratories, operation theatres, and multi-branch financials.',
    image: '/images/products/ferticare.png',
    fit: 'contain' as const,
    wideScreen: true,
    themeColor: 'rose',
    href: '/products/ferticare',
    ctaLabel: 'Learn More',
    techStack: ['Next.js', 'React', 'Node.js', 'AWS'],
    highlights: ['Unified Patient Management', 'IVF & Embryology Lab', 'OT & Day-Care Workflows', 'Multi-Branch Control'],
  },
  {
    id: 'gym-pad',
    name: 'GymPad',
    icon: <Activity className="w-9 h-9 text-blue-600" />,
    tagline: 'Fitness & Gym Management Platform',
    shortDesc:
      'An all-in-one gym management platform connecting member registration, trainer scheduling, session bookings, personalised workout routines, diet plans, and membership administration.',
    image: '/fithub.png',
    themeColor: 'blue',
    href: '/products/gympad',
    ctaLabel: 'Learn More',
    highlights: ['Structured Session Booking', 'Up to 3 Trainees / Session', 'Custom Workout & Diet Plans', 'Progress & BMI Tracking'],
  },
  {
    id: 'aculabs',
    name: 'AcuLabs',
    icon: <Beaker className="w-9 h-9 text-cyan-700" />,
    tagline: 'Laboratory Management Platform',
    shortDesc:
      'An integrated laboratory management platform connecting patient registration, test catalogues, test ordering, sample tracking, result entry, report verification, and billing.',
    image: '/images/services/data_analytics.png',
    themeColor: 'cyan',
    href: '/products/aculabs',
    ctaLabel: 'Learn More',
    highlights: ['Complete Test Lifecycle', 'Structured Result Entry', 'Review & Verification', 'Connected Lab Billing'],
  },
  {
    id: 'motor-consult',
    name: 'MotorConsult',
    icon: <Car className="w-9 h-9 text-amber-600" />,
    tagline: 'Motor Insurance Management Platform',
    statusBadge: 'Currently in Development',
    shortDesc:
      'A centralised workspace being developed to bring customer profiles, motor insurance policy administration, renewal monitoring, claims tracking, documents, and commissions together.',
    image: '/02.jpg',
    themeColor: 'amber',
    href: '/products/motorconsult',
    ctaLabel: 'Learn More',
    highlights: ['Customer & Policy Records', 'Renewal Tracking & Alerts', 'Claims Lifecycle Tracking', 'Commission & Financial Logs'],
  },
  {
    id: 'box-care',
    name: 'Box Care',
    icon: <Package className="w-9 h-9 text-purple-600" />,
    tagline: 'Packaging & E-Commerce Platform',
    shortDesc:
      'An integrated packaging procurement and e-commerce platform uniting standard corrugated cartons, custom-printed boxes, interactive 3D box sizing, wholesale pricing, and order tracking.',
    image: '/images/products/boxcare.jpg',
    themeColor: 'purple',
    href: '/products/boxcare',
    ctaLabel: 'Learn More',
    highlights: ['Interactive 3D Box Builder', 'Find My Size Finder', 'Custom Brand Printing', 'Production-to-Delivery Tracking'],
  },
  {
    id: 'thai-seyali',
    name: 'Thai Seyali',
    icon: <Smartphone className="w-9 h-9 text-rose-600" />,
    tagline: 'ASCAS Fertility Care · Patient Mobile App',
    statusBadge: 'Patient Mobile App',
    shortDesc:
      'A patient-focused digital healthcare mobile app for ASCAS Fertility Clinic, connecting patients with appointments, IVF/IUI milestones, prescriptions, medication reminders, and medical reports.',
    image: '/images/products/thai-seyali.png',
    themeColor: 'rose',
    href: '/products/thai-seyali',
    ctaLabel: 'Learn More',
    techStack: ['React Native', 'Android', 'iOS', 'OTP Auth'],
    highlights: ['Patient Dashboard & Timeline', 'IVF & IUI Milestones', 'Prescriptions & Med Reminders', 'English & Tamil Support'],
  },
  {
    id: 'clinic-cms',
    name: 'Clinic CMS',
    icon: <Hospital className="w-9 h-9 text-emerald-600" />,
    tagline: 'Efficiency & Patient Care',
    shortDesc:
      'A role-based digital clinic management platform designed to centralise client onboarding, appointment scheduling, document sharing, and administrative oversight.',
    image: '/01.jpg',
    themeColor: 'emerald',
    href: '/contact?subject=Clinic%20CMS%20Enquiry',
    ctaLabel: 'Learn More',
    highlights: ['Client Self-Service', 'Staff Records Portal', 'Verified Doc Access', 'Role-Based Security'],
  },
];

const taglineColorMap: Record<string, string> = {
  rose: 'text-rose-600',
  blue: 'text-blue-600',
  cyan: 'text-[#0E7490]',
  amber: 'text-amber-600',
  purple: 'text-purple-600',
  emerald: 'text-emerald-600',
};

const cardTintMap: Record<string, string> = {
  rose: 'bg-rose-50/40 border-rose-200/80',
  blue: 'bg-sky-50/45 border-sky-200/80',
  cyan: 'bg-cyan-50/45 border-cyan-200/80',
  amber: 'bg-amber-50/45 border-amber-200/80',
  purple: 'bg-purple-50/40 border-purple-200/80',
  emerald: 'bg-emerald-50/40 border-emerald-200/80',
};

const ProductSection = () => {
  return (
    <div className="bg-gradient-to-b from-sky-50/40 via-white to-slate-50 min-h-screen text-slate-800 selection:bg-cyan-500/20 selection:text-slate-900 pt-28 pb-20 overflow-x-hidden relative">
      {/* Subtle background grid & glows */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:30px_30px] opacity-45 pointer-events-none z-0" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#5EC6D9]/15 rounded-full filter blur-[128px] pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-[#FFD98A]/20 rounded-full filter blur-[128px] pointer-events-none" />

      {/* Centered Header */}
      <section className="relative pt-2 pb-10 z-10">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#06132B] mb-4 tracking-tight uppercase">
              Our Product Suite
            </h1>
            <p className="text-lg text-slate-600 max-w-4xl mx-auto font-medium leading-relaxed">
              The Acutix Product Suite provides scalable, web-based platforms engineered to simplify operations, unify clinical and business workflows, and give organisations complete institutional visibility.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Products Showcase */}
      <section className="pb-12 container mx-auto px-6 max-w-7xl z-10 relative">
        <div className="space-y-16">
          {products.map((product, pIdx) => {
            const taglineColor = taglineColorMap[product.themeColor] ?? 'text-blue-600';
            const cardTint = cardTintMap[product.themeColor] ?? 'bg-slate-50 border-slate-200';
            return (
              <div
                key={product.id}
                id={product.id}
                className={`group relative rounded-[2.5rem] border p-6 sm:p-10 shadow-sm hover:shadow-xl transition-all duration-300 ${cardTint}`}
              >
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
                  {/* Visual Side inside Laptop or Tablet */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-80px' }}
                    className={`lg:col-span-6 ${pIdx % 2 === 1 ? 'lg:order-last' : ''}`}
                  >
                    <DeviceShowcase
                      image={product.image}
                      name={product.name}
                      variant={pIdx % 2 === 0 ? 'laptop' : 'tablet'}
                      techStack={product.techStack}
                      fit={'fit' in product ? product.fit : undefined}
                      wideScreen={'wideScreen' in product ? product.wideScreen : undefined}
                    />
                  </motion.div>

                  {/* Short Overview & Learn More */}
                  <div className="lg:col-span-6 space-y-6">
                    <motion.div
                      initial={{ opacity: 0, x: pIdx % 2 === 0 ? 24 : -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="space-y-4"
                    >
                      <div className="flex flex-wrap items-center gap-4">
                        <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-xs">
                          {product.icon}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5 mb-1">
                            <span className={`${taglineColor} text-xs font-bold uppercase tracking-[0.18em]`}>
                              {product.tagline}
                            </span>
                            {product.statusBadge && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                                {product.statusBadge}
                              </span>
                            )}
                          </div>
                          <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight">
                            {product.name}
                          </h2>
                        </div>
                      </div>

                      <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">
                        {product.shortDesc}
                      </p>
                    </motion.div>

                    {/* Key Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {product.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="flex items-center gap-2.5 p-3.5 bg-white/95 rounded-2xl border border-slate-200/80 shadow-2xs"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="text-sm font-semibold text-slate-700">{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {/* Learn More Button */}
                    <div className="pt-2">
                      <Link
                        href={product.href}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-black hover:bg-[#0B1F3A] text-white font-semibold text-sm transition-all duration-300 shadow-md shadow-black/15"
                      >
                        {product.ctaLabel}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default ProductSection;
