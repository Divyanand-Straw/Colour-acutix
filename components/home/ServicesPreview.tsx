'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Code2,
  Globe,
  Smartphone,
  CloudLightning,
  Cpu,
  ShieldCheck,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

interface ServiceData {
  id: string;
  icon: React.ReactNode;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  techStack: string[];
  benefits: string[];
  color: string;
  image: string;
}

const servicesData: ServiceData[] = [
  {
    id: 'custom-software',
    icon: <Code2 className="w-5 h-5" />,
    title: 'Custom Software Development',
    shortDesc: 'Bespoke enterprise applications tailored for complex business operations.',
    fullDesc: 'We architect and build modular, secure, and highly scalable software solutions aligned directly with your unique corporate workflows and integrations.',
    features: ['Modular Microservices', 'Enterprise REST/GraphQL APIs', 'Legacy System Migration', 'Automated QA Pipelines'],
    techStack: ['Node.js', 'Python', 'Java', 'Go', 'Docker'],
    benefits: ['Aligned with Your Workflows', 'Zero Licensing Fees', 'Full Code Ownership'],
    color: 'blue',
    image: '/images/services/custom_software.png',
  },
  {
    id: 'web-dev',
    icon: <Globe className="w-5 h-5" />,
    title: 'Website Development',
    shortDesc: 'High-performance web applications and responsive B2B portal layouts.',
    fullDesc: 'We construct lightning-fast web environments utilizing Next.js Server Components, optimized image assets, and structured data layouts for optimal SEO and conversion.',
    features: ['Next.js App Router Core', 'Answer Engine Optimizations', 'Dynamic Client Portals', 'Headless CMS Configurations'],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'PostgreSQL'],
    benefits: ['Fast Page Performance', 'SEO-Ready Markup', 'Responsive Across Devices'],
    color: 'indigo',
    image: '/images/services/website_development.png',
  },
  {
    id: 'mobile-dev',
    icon: <Smartphone className="w-5 h-5" />,
    title: 'Mobile App Development',
    shortDesc: 'Native and hybrid iOS/Android apps built with Flutter & React Native.',
    fullDesc: 'We construct beautiful, multi-platform applications integrated with offline sync capabilities, local biometric security, and push alert triggers.',
    features: ['Flutter & React Native', 'Offline Sync & Cache', 'Biometric Authorization', 'Native Device API Linking'],
    techStack: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase'],
    benefits: ['Single Unified Codebase', 'Seamless App Store Deployment', 'Responsive Native Performance'],
    color: 'purple',
    image: '/images/services/mobile_development.png',
  },
  {
    id: 'cloud-solutions',
    icon: <CloudLightning className="w-5 h-5" />,
    title: 'Cloud Infrastructure Solutions',
    shortDesc: 'Automated auto-scaling infrastructure deployed securely on AWS & Azure.',
    fullDesc: 'We manage and orchestrate multi-tenant server configurations, setting up containerized Kubernetes pods and robust REST API pipelines to guarantee maximum uptime.',
    features: ['Kubernetes Cluster Design', 'Docker Container Pipelines', 'CI/CD Jenkins/Actions Setups', 'Serverless APIs Operations'],
    techStack: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform'],
    benefits: ['High-Availability Hosting', 'Controlled Cloud Costs', 'Scalable Deployments'],
    color: 'sky',
    image: '/images/services/cloud_solutions.png',
  },
  {
    id: 'ai-automation',
    icon: <Cpu className="w-5 h-5" />,
    title: 'AI Integration & Automation',
    shortDesc: 'Multiply operational speed using custom LLM agents and pipeline models.',
    fullDesc: 'We integrate cognitive services, fine-tuned large language model executors, and workflow bots to automate clinical intakes, invoice parsing, and operations.',
    features: ['LLM Workflow Hooking', 'Cognitive Text Extraction', 'Retrieval-Augmented Search (RAG)', 'Automated Slack/Teams Bots'],
    techStack: ['OpenAI API', 'LangChain', 'Python', 'PyTorch', 'Vector DBs'],
    benefits: ['Reduced Manual Entry', 'Consistent Data Accuracy', 'Human-in-the-Loop Workflows'],
    color: 'emerald',
    image: '/images/services/ai_automation.png',
  },
  {
    id: 'cyber-security',
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'Cyber Security & Compliance',
    shortDesc: 'Vulnerability assessments, network encryption, and data compliance.',
    fullDesc: 'We install bulletproof security protocols. From setting up robust OAuth 2.0 logins to HIPAA compliance mapping, we safeguard critical enterprise databases.',
    features: ['Vulnerability Scan Tools', 'HIPAA/GDPR Compliance Mappings', 'OAuth 2.0 & IAM Setup', 'End-to-End Database Encryption'],
    techStack: ['Auth0', 'AWS KMS', 'HashiCorp Vault', 'OWASP ZAP'],
    benefits: ['Zero Regulatory Fines', 'Client Data Privacy Guarantee', 'Secure External Penetration Audits'],
    color: 'rose',
    image: '/images/services/cyber_security.png',
  }
];

const serviceColorMap: Record<
  string,
  {
    tabActive: string;
    iconActive: string;
    iconIdle: string;
    panel: string;
    badge: string;
    chip: string;
    button: string;
  }
> = {
  blue: {
    tabActive: 'bg-blue-50/90 border-blue-300 shadow-md shadow-blue-500/10',
    iconActive: 'bg-blue-600 text-white border-blue-600 scale-105 shadow-sm',
    iconIdle: 'bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-100',
    panel: 'bg-gradient-to-br from-blue-50/70 via-white to-sky-50/60 border-blue-200/80',
    badge: 'text-blue-700 bg-blue-100/90 border-blue-200',
    chip: 'border-blue-200/70 bg-white',
    button: 'bg-blue-600 hover:bg-blue-700 text-white',
  },
  indigo: {
    tabActive: 'bg-indigo-50/90 border-indigo-300 shadow-md shadow-indigo-500/10',
    iconActive: 'bg-indigo-600 text-white border-indigo-600 scale-105 shadow-sm',
    iconIdle: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-100',
    panel: 'bg-gradient-to-br from-indigo-50/70 via-white to-violet-50/60 border-indigo-200/80',
    badge: 'text-indigo-700 bg-indigo-100/90 border-indigo-200',
    chip: 'border-indigo-200/70 bg-white',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
  purple: {
    tabActive: 'bg-purple-50/90 border-purple-300 shadow-md shadow-purple-500/10',
    iconActive: 'bg-purple-600 text-white border-purple-600 scale-105 shadow-sm',
    iconIdle: 'bg-purple-50 text-purple-600 border-purple-100 group-hover:bg-purple-100',
    panel: 'bg-gradient-to-br from-purple-50/70 via-white to-fuchsia-50/50 border-purple-200/80',
    badge: 'text-purple-700 bg-purple-100/90 border-purple-200',
    chip: 'border-purple-200/70 bg-white',
    button: 'bg-purple-600 hover:bg-purple-700 text-white',
  },
  sky: {
    tabActive: 'bg-sky-50/90 border-sky-300 shadow-md shadow-sky-500/10',
    iconActive: 'bg-sky-600 text-white border-sky-600 scale-105 shadow-sm',
    iconIdle: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-100',
    panel: 'bg-gradient-to-br from-sky-50/80 via-white to-cyan-50/60 border-sky-200/80',
    badge: 'text-sky-700 bg-sky-100/90 border-sky-200',
    chip: 'border-sky-200/70 bg-white',
    button: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  emerald: {
    tabActive: 'bg-emerald-50/90 border-emerald-300 shadow-md shadow-emerald-500/10',
    iconActive: 'bg-emerald-600 text-white border-emerald-600 scale-105 shadow-sm',
    iconIdle: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-100',
    panel: 'bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/60 border-emerald-200/80',
    badge: 'text-emerald-700 bg-emerald-100/90 border-emerald-200',
    chip: 'border-emerald-200/70 bg-white',
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  rose: {
    tabActive: 'bg-rose-50/90 border-rose-300 shadow-md shadow-rose-500/10',
    iconActive: 'bg-rose-600 text-white border-rose-600 scale-105 shadow-sm',
    iconIdle: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-100',
    panel: 'bg-gradient-to-br from-rose-50/70 via-white to-amber-50/50 border-rose-200/80',
    badge: 'text-rose-700 bg-rose-100/90 border-rose-200',
    chip: 'border-rose-200/70 bg-white',
    button: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
};

export default function ServicesPreview() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const activeSvc = servicesData[activeTab];
  const activeColors = serviceColorMap[activeSvc.color] ?? serviceColorMap.blue;

  return (
    <section className="pt-16 pb-24 bg-gradient-to-br from-slate-50 via-cyan-50/30 to-indigo-50/35 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 translate-x-1/3 w-[30rem] h-[30rem] rounded-full bg-[#5EC6D9]/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 -translate-x-1/3 w-[30rem] h-[30rem] rounded-full bg-[#FFD98A]/20 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">

        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-20 space-y-4">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-indigo-50 text-indigo-700 border border-indigo-200">
            Enterprise Services
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-sans relative inline-block">
            Accelerating Digital Integration
            <span className="absolute -bottom-2 left-1/4 right-1/4 h-1 bg-gradient-to-r from-[#E6A93B] via-[#E57C65] to-[#0E7490] rounded-full" />
          </h2>
          <p className="text-slate-600 text-lg pt-2">
            Explore our professional software capabilities engineered to integrate secure databases, scalable clouds, and custom digital portals.
          </p>
        </div>

        {/* Tab Console Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch min-h-[500px]">

          {/* Left Column: Selectable tabs */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {servicesData.map((svc, index) => {
              const isActive = index === activeTab;
              const svcColors = serviceColorMap[svc.color] ?? serviceColorMap.blue;
              return (
                <button
                  key={svc.id}
                  onClick={() => setActiveTab(index)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${isActive
                    ? svcColors.tabActive
                    : 'bg-white/90 hover:bg-white border-slate-200/80 hover:border-slate-300 shadow-2xs'
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl border transition-all duration-300 ${isActive ? svcColors.iconActive : svcColors.iconIdle
                      }`}>
                      {svc.icon}
                    </div>
                    <div>
                      <span className={`block text-base font-bold font-sans transition-colors duration-300 ${isActive ? 'text-slate-950' : 'text-slate-800 group-hover:text-slate-950'
                        }`}>
                        {svc.title}
                      </span>
                      <p className="text-xs text-slate-500 font-semibold line-clamp-1 mt-0.5">
                        {svc.shortDesc}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4.5 h-4.5 transition-all duration-300 ${isActive ? 'text-slate-900 translate-x-0' : 'text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1'
                    }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: High-fidelity active tab contents panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className={`w-full h-full rounded-3xl border p-8 flex flex-col justify-between shadow-lg shadow-slate-900/5 relative overflow-hidden ${activeColors.panel}`}
              >
                {/* Background soft glow */}
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/50 blur-[80px] pointer-events-none" />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start flex-1 mb-8">

                  {/* Detailed Description */}
                  <div className="md:col-span-6 space-y-5">
                    <span className={`text-[10px] font-bold uppercase tracking-wider border px-2.5 py-1 rounded-full w-fit block ${activeColors.badge}`}>
                      Enterprise Grade
                    </span>
                    <h3 className="text-2xl font-bold text-slate-950 font-sans leading-tight">
                      {activeSvc.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {activeSvc.fullDesc}
                    </p>

                    {/* Features list */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Capabilities</span>
                      <div className="flex flex-wrap gap-2">
                        {activeSvc.features.map((feat, i) => (
                          <div key={i} className={`flex items-center gap-1.5 text-xs text-slate-700 border px-2.5 py-1 rounded-lg shadow-2xs ${activeColors.chip}`}>
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span className="font-semibold">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Active Service Image */}
                  <div className="md:col-span-6 h-full flex flex-col justify-center">
                    <div className="relative w-full min-h-[260px] md:min-h-[300px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-md bg-white">
                      <Image
                        src={activeSvc.image}
                        alt={activeSvc.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 420px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E7490] hover:text-[#0B5E75] transition-colors shrink-0"
                  >
                    Explore All Services
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Footer panel info */}
                <div className="pt-6 border-t border-slate-200/80 flex flex-col md:flex-row gap-6 md:gap-0 justify-between items-stretch md:items-center">

                  {/* Business Benefits & Stack */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">Business Impact:</span>
                      <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100/80 px-2.5 py-0.5 rounded-full border border-emerald-200">{activeSvc.benefits[0]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">Tech Stack:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeSvc.techStack.map((tech, idx) => (
                          <span key={idx} className="text-[9px] font-bold text-slate-700 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E7490] hover:text-[#0B5E75] transition-colors shrink-0"
                  >
                    Explore All Services
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
