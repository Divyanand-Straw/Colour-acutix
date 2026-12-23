'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import type { ProductLandingData } from '@/data/productsLanding';
import DeviceShowcase from '@/components/products/DeviceShowcase';
import BoxBuilderPreview from '@/components/products/BoxBuilderPreview';
import ThaiSeyaliPreview from '@/components/products/ThaiSeyaliPreview';

const THEME_ACCENTS: Record<
  ProductLandingData['themeColor'],
  {
    eyebrow: string;
    cardTint: string;
    numberBadge: string;
    roleCard: string;
    stepBadge: string;
    accentText: string;
  }
> = {
  rose: {
    eyebrow: 'bg-rose-50 text-rose-700 border-rose-200',
    cardTint: 'from-rose-50/75 to-white border-rose-200/80 hover:border-rose-300',
    numberBadge: 'bg-rose-600 text-white',
    roleCard: 'bg-rose-50/45 border-rose-200/80',
    stepBadge: 'bg-rose-600 text-white',
    accentText: 'text-rose-700',
  },
  blue: {
    eyebrow: 'bg-sky-50 text-sky-700 border-sky-200',
    cardTint: 'from-sky-50/80 to-white border-sky-200/80 hover:border-sky-300',
    numberBadge: 'bg-blue-600 text-white',
    roleCard: 'bg-sky-50/45 border-sky-200/80',
    stepBadge: 'bg-blue-600 text-white',
    accentText: 'text-blue-700',
  },
  cyan: {
    eyebrow: 'bg-cyan-50 text-[#0E7490] border-cyan-200',
    cardTint: 'from-cyan-50/80 to-white border-cyan-200/80 hover:border-cyan-300',
    numberBadge: 'bg-[#0E7490] text-white',
    roleCard: 'bg-cyan-50/45 border-cyan-200/80',
    stepBadge: 'bg-[#0E7490] text-white',
    accentText: 'text-[#0E7490]',
  },
  amber: {
    eyebrow: 'bg-amber-50 text-amber-800 border-amber-200',
    cardTint: 'from-amber-50/80 to-white border-amber-200/80 hover:border-amber-300',
    numberBadge: 'bg-amber-600 text-white',
    roleCard: 'bg-amber-50/45 border-amber-200/80',
    stepBadge: 'bg-amber-600 text-white',
    accentText: 'text-amber-700',
  },
  purple: {
    eyebrow: 'bg-purple-50 text-purple-700 border-purple-200',
    cardTint: 'from-purple-50/80 to-white border-purple-200/80 hover:border-purple-300',
    numberBadge: 'bg-purple-700 text-white',
    roleCard: 'bg-purple-50/45 border-purple-200/80',
    stepBadge: 'bg-purple-700 text-white',
    accentText: 'text-purple-700',
  },
  emerald: {
    eyebrow: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    cardTint: 'from-emerald-50/80 to-white border-emerald-200/80 hover:border-emerald-300',
    numberBadge: 'bg-emerald-600 text-white',
    roleCard: 'bg-emerald-50/45 border-emerald-200/80',
    stepBadge: 'bg-emerald-600 text-white',
    accentText: 'text-emerald-700',
  },
};

export default function ProductLandingView({ product }: { product: ProductLandingData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const accent = THEME_ACCENTS[product.themeColor];

  return (
    <article className="bg-white text-slate-800 min-h-screen overflow-x-hidden">
      {/* 1. Product Hero */}
      <section className="relative bg-gradient-to-br from-sky-50/75 via-white to-amber-50/50 pt-28 pb-20 md:pt-32 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:30px_30px] opacity-40 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-[#0B1F3A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Products
            </Link>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${accent.eyebrow}`}
                >
                  {product.hero.eyebrow}
                </span>
                {product.statusBadge && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                    {product.statusBadge}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#06132B] tracking-tight leading-[1.14]">
                {product.hero.headline}
              </h1>

              <div className="space-y-4">
                {product.hero.descriptions.map((para, i) => (
                  <p key={i} className="text-base md:text-lg text-slate-600 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href={product.hero.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-white font-semibold text-sm shadow-lg shadow-[#0B1F3A]/20 transition-all"
                >
                  {product.hero.primaryCta.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={product.hero.secondaryCta.href}
                  className="inline-flex items-center justify-center px-7 py-4 rounded-xl bg-white hover:bg-slate-50 text-[#06132B] font-semibold text-sm border border-slate-300 transition-all shadow-2xs"
                >
                  {product.hero.secondaryCta.label}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 group">
              <DeviceShowcase
                image={product.image}
                name={product.name}
                variant={product.deviceVariant}
                fit={product.imageFit}
                wideScreen={product.wideScreen}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Value Proposition */}
      <section className="py-20 bg-white border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14 space-y-3">
            <span
              className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${accent.eyebrow}`}
            >
              Business Outcomes
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight">
              {product.valueProposition.heading}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {product.valueProposition.items.map((item) => (
              <div
                key={item.title}
                className={`rounded-3xl bg-gradient-to-b border p-8 shadow-xs hover:shadow-lg transition-all duration-300 ${accent.cardTint}`}
              >
                {item.number && (
                  <span
                    className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-mono font-bold mb-5 ${accent.numberBadge}`}
                  >
                    {item.number}
                  </span>
                )}
                <h3 className="text-xl font-bold text-[#06132B] mb-3">{item.title}</h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Platform Overview */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-sky-50/35 to-white border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span
                className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${accent.eyebrow}`}
              >
                <Layers className="w-3.5 h-3.5" />
                Platform Overview
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight">
                {product.overview.heading}
              </h2>
              <div className="space-y-4">
                {product.overview.paragraphs.map((para, idx) => (
                  <p key={idx} className="text-base md:text-lg text-slate-600 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
              {product.overview.supportingStatement && (
                <p className={`text-base font-bold pt-2 ${accent.accentText}`}>
                  {product.overview.supportingStatement}
                </p>
              )}
              {product.distinctionNote && (
                <div className="rounded-2xl bg-rose-50/75 border border-rose-200 p-5 space-y-1.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-rose-700">
                    {product.distinctionNote.title}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {product.distinctionNote.description}
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-slate-200/90 p-7 shadow-md space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Connected Ecosystem Highlights
                </h3>
                <div className="space-y-3">
                  {product.overview.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span className="text-sm font-semibold text-slate-800">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Box Builder for Box Care */}
      {product.slug === 'boxcare' && <BoxBuilderPreview />}

      {/* Interactive Mobile App Preview for Thai Seyali */}
      {product.slug === 'thai-seyali' && <ThaiSeyaliPreview />}

      {/* 4. Core Product Modules / Capabilities */}
      <section id="modules" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
            <span
              className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${accent.eyebrow}`}
            >
              Core Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight">
              {product.modules.heading}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.modules.items.map((mod) => (
              <div
                key={mod.number}
                className={`rounded-2xl bg-gradient-to-b border p-6 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between ${accent.cardTint}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${accent.numberBadge}`}
                    >
                      {mod.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#06132B]">{mod.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{mod.description}</p>
                  {mod.bullets && mod.bullets.length > 0 && (
                    <ul className="pt-2 flex flex-wrap gap-1.5">
                      {mod.bullets.map((b) => (
                        <li
                          key={b}
                          className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-full"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Role-Based Workflows */}
      <section className="py-20 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14 space-y-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${accent.eyebrow}`}
            >
              <Users className="w-3.5 h-3.5" />
              Role-Based Workflows
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight">
              {product.roles.heading}
            </h2>
          </div>

          <div
            className={`grid gap-6 ${product.roles.items.length === 3
              ? 'md:grid-cols-3'
              : product.roles.items.length === 4
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
          >
            {product.roles.items.map((item) => (
              <div
                key={item.role}
                className={`rounded-2xl border p-6 shadow-2xs ${accent.roleCard}`}
              >
                <h3 className="text-lg font-bold text-[#06132B] mb-2">{item.role}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Connected Workflow / Multi-Branch / Packaging Journey */}
      <section id="workflow" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14 space-y-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${accent.eyebrow}`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Connected Operations
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight">
              {product.specialSection.heading}
            </h2>
            {product.specialSection.intro && (
              <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                {product.specialSection.intro}
              </p>
            )}
          </div>

          {product.specialSection.kind === 'bullets' ? (
            <div className="max-w-4xl mx-auto">
              <div className="grid sm:grid-cols-2 gap-4">
                {product.specialSection.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className={`flex items-center gap-3 p-5 rounded-2xl border shadow-2xs ${accent.roleCard}`}
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span className="text-sm md:text-base font-bold text-[#06132B]">
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>
              {product.specialSection.note && (
                <p className="text-center text-sm text-slate-600 mt-6 font-medium">
                  {product.specialSection.note}
                </p>
              )}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {product.specialSection.steps.map((step) => (
                <div
                  key={step.step}
                  className={`rounded-2xl bg-gradient-to-b border p-6 shadow-xs ${accent.cardTint}`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-full text-xs font-mono font-bold mb-4 ${accent.stepBadge}`}
                  >
                    {step.step}
                  </span>
                  <h3 className="text-base font-bold text-[#06132B] mb-1.5">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Secondary Connected Ecosystem Section (e.g. Clinic EMR Sync) */}
      {product.secondarySpecialSection && (
        <section className="py-20 bg-gradient-to-br from-slate-50 via-rose-50/25 to-white border-t border-slate-200/70">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-14 space-y-3">
              <span
                className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${accent.eyebrow}`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Connected Clinic Ecosystem
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight">
                {product.secondarySpecialSection.heading}
              </h2>
              {product.secondarySpecialSection.intro && (
                <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                  {product.secondarySpecialSection.intro}
                </p>
              )}
            </div>

            {product.secondarySpecialSection.kind === 'bullets' && (
              <div className="max-w-4xl mx-auto">
                <div className="grid sm:grid-cols-2 gap-4">
                  {product.secondarySpecialSection.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className={`flex items-center gap-3 p-5 rounded-2xl border shadow-2xs ${accent.roleCard}`}
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span className="text-sm md:text-base font-bold text-[#06132B]">
                        {bullet}
                      </span>
                    </div>
                  ))}
                </div>
                {product.secondarySpecialSection.note && (
                  <p className="text-center text-sm text-slate-600 mt-6 font-medium max-w-3xl mx-auto leading-relaxed">
                    {product.secondarySpecialSection.note}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 7. Frequently Asked Questions */}
      <section className="py-20 bg-slate-50/80 border-t border-slate-200/80">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <span
              className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${accent.eyebrow}`}
            >
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight">
              {product.faqs.heading}
            </h2>
          </div>

          <div className="space-y-3">
            {product.faqs.items.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white border border-slate-200/90 shadow-2xs overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors"
                  >
                    <h3 className="text-base font-bold text-[#06132B]">{faq.question}</h3>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm md:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Final Conversion Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative rounded-3xl bg-black border border-white/10 p-10 md:p-16 text-center text-white shadow-2xl shadow-black/25 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.2)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none z-0" />
            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-[#5EC6D9]" />
                <span>{product.statusBadge ?? product.name}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
                {product.finalCta.headline}
              </h2>
              <p className="text-base md:text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
                {product.finalCta.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                <Link
                  href={product.finalCta.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white hover:bg-neutral-100 text-black font-bold text-sm transition-colors shadow-lg"
                >
                  {product.finalCta.primaryCta.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={product.finalCta.secondaryCta.href}
                  className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-transparent hover:bg-white/10 text-white border border-white/30 hover:border-white font-bold text-sm transition-colors"
                >
                  {product.finalCta.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
