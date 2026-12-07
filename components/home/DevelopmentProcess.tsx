'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, 
  Layers, 
  GitPullRequest, 
  Lock, 
  CloudUpload, 
  HeartHandshake,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

interface ProcessStep {
  step: string;
  title: string;
  icon: React.ReactNode;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
}

const steps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    icon: <Compass className="w-5 h-5 text-blue-600" />,
    shortDesc: 'Scoping requirements and designing robust schema blueprints.',
    fullDesc: 'We coordinate with your executive team to draft comprehensive technical scopes. This includes entity relationship diagrams (ERD), API specifications, cloud infrastructure budgets, and a detailed milestone delivery roadmap.',
    deliverables: ['API Scope Document', 'AWS/Azure Architecture Blueprint', 'Database Entity Relationship Design (ERD)']
  },
  {
    step: '02',
    title: 'Agile Prototyping',
    icon: <Layers className="w-5 h-5 text-indigo-600" />,
    shortDesc: 'Iterative sprint releases transforming wireframes into React UI.',
    fullDesc: 'Our engineers run weekly agile sprints to translate wireframes into pixel-perfect frontend layouts. Clients review live test instances on Vercel at the end of every sprint, offering immediate feedback loops.',
    deliverables: ['High-Fidelity UI Mockups', 'Vercel Deployment Staging Links', 'Sprint Burndown Charts']
  },
  {
    step: '03',
    title: 'Continuous Integration',
    icon: <GitPullRequest className="w-5 h-5 text-purple-600" />,
    shortDesc: 'Automated code merges backed by rigorous TypeScript audits.',
    fullDesc: 'Every pull request submitted to our core repository triggers automated pipelines checking for typescript errors, linting issues, and unit test validations before merge, maintaining high codebase health.',
    deliverables: ['GitHub Action CI Workflows', 'Unit Test Coverage Logs', 'Automated Code Quality Scans']
  },
  {
    step: '04',
    title: 'Security & Compliance Audits',
    icon: <Lock className="w-5 h-5 text-rose-500 animate-pulse" />,
    shortDesc: 'Strict HIPAA / GDPR mappings and database audits.',
    fullDesc: 'Prior to staging deployment, the codebase undergoes manual vulnerability scanning. We implement standard JWT/OAuth authorization protocols, data encryption keys, and HIPAA logs for medical platform data integrity.',
    deliverables: ['OWASP ZAP Intrusion Scans', 'Data Encryption Keys Configuration', 'HIPAA compliant Audit Trails']
  },
  {
    step: '05',
    title: 'Cloud Deployment',
    icon: <CloudUpload className="w-5 h-5 text-sky-500" />,
    shortDesc: 'Containerized Kubernetes cluster deployment on AWS.',
    fullDesc: 'We package the software into secure Docker containers, deploying them across autoscaling Kubernetes clusters. We route webhooks, configure SSL domains, and verify telemetry parameters.',
    deliverables: ['Kubernetes Deployment Manifests', 'AWS CloudWatch Performance Alerts', 'HTTPS SSL Certification']
  },
  {
    step: '06',
    title: 'SLA Support Operations',
    icon: <HeartHandshake className="w-5 h-5 text-emerald-600" />,
    shortDesc: 'Continuous uptime logging and automated db backups.',
    fullDesc: 'Acutix maintains long-term B2B SLA partnerships. We configure daily encrypted database backups, monitor server telemetry metrics, and deliver responsive patches to accommodate traffic increases.',
    deliverables: ['Daily Encrypted Backups', 'Telemetry Server Logging Dashboard', 'Guaranteed B2B SLA Response Matrix']
  }
];

export default function DevelopmentProcess() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const curStep = steps[activeStep];

  return (
    <section className="py-24 bg-gradient-to-b from-amber-50/35 via-white to-sky-50/40 relative overflow-hidden">
      {/* Background soft gradients */}
      <div className="absolute top-10 left-10 w-80 h-80 rounded-full bg-[#FFD98A]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#5EC6D9]/20 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* Title */}
        <div className="max-w-3xl mx-auto text-center mb-20 space-y-4">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-50 text-amber-800 border border-amber-200">
            Our Workflow
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Enterprise Software Delivery Lifecycle
          </h2>
          <p className="text-slate-600 text-lg">
            We employ a rigorous, structured engineering lifecycle to ensure your software is deployed on-time, bug-free, and fully secure.
          </p>
        </div>

        {/* Horizontal Timeline Connector (Desktop) */}
        <div className="hidden lg:flex items-center justify-between relative mb-14 px-8">
          <div className="absolute left-16 right-16 top-1/2 -translate-y-1/2 h-1 rounded-full bg-gradient-to-r from-cyan-200 via-indigo-200 to-emerald-200 z-0" />
          {steps.map((item, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
              >
                <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-to-br from-[#0E7490] to-[#0284C7] text-white border-[#0E7490] scale-110 shadow-lg shadow-cyan-600/25' 
                    : 'bg-white text-slate-600 border-slate-200 group-hover:border-[#0E7490] group-hover:text-[#0E7490] group-hover:bg-cyan-50'
                }`}>
                  {item.step}
                </div>
                <span className={`text-xs font-bold font-sans mt-3 max-w-[120px] text-center transition-colors duration-300 ${
                  isActive ? 'text-[#0E7490]' : 'text-slate-600 group-hover:text-[#0E7490]'
                }`}>
                  {item.title.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Mobile Stepper / Selector (Left Side on mobile/desktop) */}
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 block lg:hidden">
              Select Lifecycle Step
            </span>
            {steps.map((item, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between group ${
                    isActive 
                      ? 'bg-gradient-to-r from-cyan-50 to-sky-50 border-cyan-300 shadow-sm' 
                      : 'bg-white/90 hover:bg-sky-50/50 border-slate-200 hover:border-cyan-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md transition-colors ${isActive ? 'bg-[#0E7490] text-white' : 'bg-slate-100 text-slate-500 group-hover:text-[#0E7490] group-hover:bg-cyan-50'}`}>
                      {item.step}
                    </span>
                    <span className={`text-sm font-bold font-sans transition-colors ${isActive ? 'text-slate-950' : 'text-slate-700 group-hover:text-[#0E7490]'}`}>
                      {item.title}
                    </span>
                  </div>
                  <ArrowRight className={`w-4 h-4 transition-all duration-300 ${isActive ? 'text-[#0E7490] opacity-100 translate-x-0' : 'text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1'}`} />
                </button>
              );
            })}
          </div>

          {/* Step Detail Card (Right Side) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-sky-50/75 via-white to-amber-50/45 border border-cyan-200/80 rounded-2xl p-8 h-full flex flex-col justify-between shadow-md shadow-cyan-900/5 relative overflow-hidden"
              >
                <div className="space-y-6">
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-xl border border-cyan-200/80 shadow-xs">
                      {curStep.icon}
                    </div>
                    <div>
                      <span className="inline-block text-[10px] font-bold font-mono text-[#0E7490] bg-cyan-100/80 border border-cyan-200 px-2.5 py-0.5 rounded-full uppercase tracking-widest mb-1">
                        Phase {curStep.step}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 font-sans">
                        {curStep.title}
                      </h3>
                    </div>
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-3">
                    <p className="text-sm font-bold text-slate-800 leading-normal italic">
                      &ldquo;{curStep.shortDesc}&rdquo;
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {curStep.fullDesc}
                    </p>
                  </div>

                  {/* Deliverables List */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Deliverables &amp; IP</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {curStep.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-white border border-emerald-200/80 p-2.5 rounded-xl shadow-2xs">
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="font-semibold leading-tight">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-cyan-200/60 mt-6 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-semibold font-mono">Workflow: Standard B2B Agile Model</span>
                  <button 
                    onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                    className="px-4 py-2 rounded-full bg-[#0E7490] hover:bg-[#0B5E75] text-white font-bold flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
                  >
                    Next Phase
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
