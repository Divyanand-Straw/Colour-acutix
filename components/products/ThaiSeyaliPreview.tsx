'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bell,
  Calendar,
  CheckCircle2,
  FileText,
  Globe,
  HeartHandshake,
  Lock,
  Pill,
  Smartphone,
} from 'lucide-react';

type PreviewTab = 'dashboard' | 'journey' | 'reports';
type AppLang = 'en' | 'ta';

const COPY = {
  en: {
    greeting: 'Welcome to ASCAS Patient Care',
    subtitle: 'Clinic-Linked Patient Portal',
    nextApptLabel: 'Upcoming Appointment',
    nextApptTitle: 'Scheduled Fertility Review',
    nextApptMeta: 'Synced with ASCAS Clinic Schedule',
    medLabel: 'Authorised Medication Schedule',
    medTitle: 'Clinic-Issued Prescription Active',
    medMeta: 'Scheduled dose reminders enabled',
    journeyHeader: 'Your Fertility Care Journey',
    journeyNote: 'Clinic-approved IVF & IUI milestones',
    steps: [
      { label: 'Initial Consultation & Registration', state: 'Completed' },
      { label: 'Baseline Investigations & Scans', state: 'Completed' },
      { label: 'Treatment Cycle Progression', state: 'In Progress' },
      { label: 'Scheduled Procedure & Review', state: 'Upcoming' },
    ],
    reportsHeader: 'Clinic-Released Documents',
    reportsNote: 'Authorised PDF viewing & downloads',
    docs: [
      { title: 'Laboratory Investigation Report', meta: 'PDF · Clinic Verified' },
      { title: 'Ultrasound / Scan Summary', meta: 'PDF · Read-Only Access' },
      { title: 'Current Prescription & Instructions', meta: 'PDF · Authorised Copy' },
      { title: 'Clinic Billing & Invoice Summary', meta: 'Subject to Clinic Integration' },
    ],
  },
  ta: {
    greeting: 'அஸ்காஸ் நோயாளர் பராமரிப்பு',
    subtitle: 'மருத்துவமனை இணைக்கப்பட்ட தளம்',
    nextApptLabel: 'வரவிருக்கும் சந்திப்பு',
    nextApptTitle: 'திட்டமிடப்பட்ட மருத்துவ ஆலோசனை',
    nextApptMeta: 'ASCAS அட்டவணையுடன் இணைக்கப்பட்டது',
    medLabel: 'மருந்து அட்டவணை நினைவூட்டல்',
    medTitle: 'மருத்துவர் வழங்கிய மருந்துச் சீட்டு',
    medMeta: 'நேரப்படி நினைவூட்டல்கள் இயக்கத்தில்',
    journeyHeader: 'உங்கள் சிகிச்சைப் பயணம்',
    journeyNote: 'அங்கீகரிக்கப்பட்ட IVF / IUI நிலைகள்',
    steps: [
      { label: 'ஆரம்ப ஆலோசனை மற்றும் பதிவு', state: 'நிறைவு' },
      { label: 'ஆய்வக பரிசோதனைகள் & ஸ்கேன்', state: 'நிறைவு' },
      { label: 'சிகிச்சை சுழற்சி முன்னேற்றம்', state: 'செயல்பாட்டில்' },
      { label: 'அடுத்தகட்ட சந்திப்பு & மதிப்பாய்வு', state: 'வரவிருக்கிறது' },
    ],
    reportsHeader: 'மருத்துவ அறிக்கைகள் & ஆவணங்கள்',
    reportsNote: 'அங்கீகரிக்கப்பட்ட PDF பார்வை',
    docs: [
      { title: 'ஆய்வகப் பரிசோதனை அறிக்கை', meta: 'PDF · மருத்துவமனை உறுதி' },
      { title: 'ஸ்கேன் மற்றும் சோதனை சுருக்கம்', meta: 'PDF · பார்வைக்கு மட்டும்' },
      { title: 'மருந்துச் சீட்டு & வழிகாட்டல்', meta: 'PDF · அங்கீகரிக்கப்பட்ட நகல்' },
      { title: 'கட்டண ரசீது & விவரம்', meta: 'மருத்துவமனை இணைப்புக்கு உட்பட்டது' },
    ],
  },
} as const;

/** Interactive patient mobile app experience preview for Thai Seyali. */
export default function ThaiSeyaliPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('dashboard');
  const [lang, setLang] = useState<AppLang>('en');
  const t = COPY[lang];

  return (
    <section
      id="app-preview"
      className="py-20 bg-gradient-to-br from-rose-50/55 via-white to-sky-50/45 border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-rose-200/80 shadow-xl shadow-rose-900/5 p-7 md:p-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Explanation & View Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wider">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Patient Mobile App Experience Preview</span>
              </div>

              <h2 className="text-2xl md:text-3xl font-extrabold text-[#06132B] tracking-tight">
                Patient-Centred Care on Mobile — Clearly Separated from Clinical Systems
              </h2>

              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Thai Seyali gives ASCAS Fertility Clinic patients authorised, read-only mobile access to their appointments, clinic-approved fertility milestones, prescriptions, medication reminders, and released reports—while the clinic EMR remains the authoritative record.
              </p>

              {/* View Selector Tabs */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Interactive Experience Views
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'dashboard' as PreviewTab, label: 'Patient Dashboard' },
                    { id: 'journey' as PreviewTab, label: 'IVF / IUI Journey' },
                    { id: 'reports' as PreviewTab, label: 'Reports & Prescriptions' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        activeTab === tab.id
                          ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-rose-200 hover:bg-rose-50/40'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Language Accessibility Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-rose-600 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#06132B]">
                      Bilingual Patient Accessibility
                    </p>
                    <p className="text-xs text-slate-600">
                      Intended English &amp; Tamil support for clearer understanding
                    </p>
                  </div>
                </div>
                <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1">
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      lang === 'en' ? 'bg-[#06132B] text-white' : 'text-slate-600'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('ta')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      lang === 'ta' ? 'bg-[#06132B] text-white' : 'text-slate-600'
                    }`}
                  >
                    தமிழ்
                  </button>
                </div>
              </div>

              {/* Explicit Patient-Only Distinction Box */}
              <div className="rounded-2xl bg-rose-50/60 border border-rose-200/80 p-4 flex items-start gap-3">
                <Lock className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#06132B]">Patient-Facing Only:</strong> Doctors and clinical staff continue using ASCAS clinic EMR systems for medical records, prescriptions, and treatment decisions.
                </p>
              </div>

              <div className="pt-1">
                <Link
                  href="/contact?subject=Thai%20Seyali%20ASCAS%20Patient%20App"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-black hover:bg-[#0B1F3A] text-white font-semibold text-sm transition-colors shadow-md"
                >
                  Contact ASCAS About Thai Seyali
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Smartphone Mockup */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-[330px] rounded-[2.6rem] bg-[#0B1220] p-3 border-[3px] border-slate-700 shadow-2xl">
                <div className="rounded-[2rem] bg-gradient-to-b from-rose-50/80 via-white to-slate-50 overflow-hidden border border-white/10">
                  {/* Phone Status Notch */}
                  <div className="px-5 pt-3 pb-2 bg-white border-b border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] font-extrabold tracking-wider uppercase text-rose-700">
                      Thai Seyali
                    </span>
                    <div className="w-14 h-2 rounded-full bg-slate-900" />
                    <span className="text-[10px] font-bold text-slate-500">
                      {lang === 'en' ? 'EN' : 'TA'}
                    </span>
                  </div>

                  {/* Screen Content */}
                  <div className="p-4 space-y-3.5 min-h-[380px]">
                    {/* Mini Header Card */}
                    <div className="rounded-2xl bg-[#06132B] text-white p-3.5 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-rose-300">
                          {t.subtitle}
                        </span>
                        <HeartHandshake className="w-4 h-4 text-rose-300" />
                      </div>
                      <p className="text-sm font-bold leading-snug">{t.greeting}</p>
                    </div>

                    {activeTab === 'dashboard' && (
                      <div className="space-y-2.5">
                        <div className="rounded-2xl bg-white border border-rose-200/80 p-3.5 shadow-2xs">
                          <div className="flex items-center gap-2 text-rose-700 text-[11px] font-bold mb-1">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{t.nextApptLabel}</span>
                          </div>
                          <p className="text-xs font-bold text-[#06132B]">{t.nextApptTitle}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{t.nextApptMeta}</p>
                        </div>

                        <div className="rounded-2xl bg-white border border-slate-200/90 p-3.5 shadow-2xs">
                          <div className="flex items-center gap-2 text-emerald-700 text-[11px] font-bold mb-1">
                            <Pill className="w-3.5 h-3.5" />
                            <span>{t.medLabel}</span>
                          </div>
                          <p className="text-xs font-bold text-[#06132B]">{t.medTitle}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{t.medMeta}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveTab('journey')}
                            className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-left cursor-pointer hover:bg-rose-100/70 transition-colors"
                          >
                            <Bell className="w-3.5 h-3.5 text-rose-600 mb-1" />
                            <span className="block text-[11px] font-bold text-[#06132B]">
                              IVF / IUI Steps
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab('reports')}
                            className="rounded-xl bg-sky-50 border border-sky-200 p-2.5 text-left cursor-pointer hover:bg-sky-100/70 transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5 text-sky-700 mb-1" />
                            <span className="block text-[11px] font-bold text-[#06132B]">
                              Reports &amp; PDF
                            </span>
                          </button>
                        </div>
                      </div>
                    )}

                    {activeTab === 'journey' && (
                      <div className="rounded-2xl bg-white border border-rose-200/80 p-3.5 space-y-3 shadow-2xs">
                        <div>
                          <p className="text-xs font-bold text-[#06132B]">{t.journeyHeader}</p>
                          <p className="text-[11px] text-slate-500">{t.journeyNote}</p>
                        </div>
                        <div className="space-y-2.5">
                          {t.steps.map((step, i) => (
                            <div
                              key={step.label}
                              className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-100"
                            >
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  i < 2 ? 'text-emerald-600' : 'text-rose-500'
                                }`}
                              />
                              <div className="min-w-0 flex-1">
                                <p className="text-[11px] font-bold text-[#06132B] leading-tight">
                                  {step.label}
                                </p>
                                <span className="text-[10px] font-semibold text-slate-500">
                                  {step.state}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'reports' && (
                      <div className="rounded-2xl bg-white border border-slate-200/90 p-3.5 space-y-2.5 shadow-2xs">
                        <div>
                          <p className="text-xs font-bold text-[#06132B]">{t.reportsHeader}</p>
                          <p className="text-[11px] text-slate-500">{t.reportsNote}</p>
                        </div>
                        <div className="space-y-2">
                          {t.docs.map((doc) => (
                            <div
                              key={doc.title}
                              className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-100"
                            >
                              <FileText className="w-4 h-4 text-rose-600 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-[11px] font-bold text-[#06132B] truncate">
                                  {doc.title}
                                </p>
                                <p className="text-[10px] text-slate-500">{doc.meta}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Home indicator */}
                  <div className="pb-2.5 pt-1 flex justify-center bg-slate-50">
                    <div className="w-24 h-1 rounded-full bg-slate-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
