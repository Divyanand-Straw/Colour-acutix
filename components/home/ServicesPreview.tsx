'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  Code2, 
  Globe, 
  Smartphone, 
  CloudLightning, 
  Cpu, 
  ShieldCheck, 
  ArrowRight,
  CheckCircle,
  Terminal,
  Layers,
  Sparkles,
  Lock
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
  mockup: React.ReactNode;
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
    benefits: ['100% Alignment with Business', 'Zero Licensing Fees', 'Full Code Ownership'],
    color: 'blue',
    mockup: (
      <div className="w-full h-full bg-slate-950 rounded-xl p-4 font-mono text-xs text-slate-350 flex flex-col justify-between border border-slate-800">
        <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
          <span className="text-blue-400 flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5" /> query_executor.go</span>
          <span className="text-slate-500 text-[10px]">L48 // UTF-8</span>
        </div>
        <div className="flex-grow space-y-1 text-[11px] overflow-hidden leading-relaxed">
          <p className="text-slate-500">{"// Initialize database pipeline..."}</p>
          <p><span className="text-purple-400">import</span> db <span className="text-blue-400">{"\"github.com/acutix/db-client\""}</span></p>
          <p><span className="text-purple-400">func</span> <span className="text-yellow-400">ExecuteQuery</span>(ctx context.Context) &#123;</p>
          <p className="pl-4 text-slate-400">conn := db.Connect()</p>
          <p className="pl-4 text-slate-400">defer conn.Close()</p>
          <p className="pl-4"><span className="text-rose-400">rows</span> := conn.Query(<span className="text-emerald-400">{"\"SELECT * FROM accounts\""}</span>)</p>
          <p className="pl-4 text-emerald-400">✓ Connection pool status: ACTIVE [14/50]</p>
          <p className="text-slate-500">{"// Execution complete in 24ms"}</p>
        </div>
        <div className="h-6 bg-blue-500/10 rounded flex items-center justify-between px-3 text-[10px] text-blue-400 border border-blue-500/20 mt-2 font-bold font-sans">
          <span>PIPELINE BUILD STATE</span>
          <span>SUCCESS</span>
        </div>
      </div>
    )
  },
  {
    id: 'web-dev',
    icon: <Globe className="w-5 h-5" />,
    title: 'Website Development',
    shortDesc: 'High-performance web applications and responsive B2B portal layouts.',
    fullDesc: 'We construct lightning-fast web environments utilizing Next.js Server Components, optimized image assets, and structured data layouts for optimal SEO and conversion.',
    features: ['Next.js App Router Core', 'Answer Engine Optimizations', 'Dynamic Client Portals', 'Headless CMS Configurations'],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'PostgreSQL'],
    benefits: ['Sub-second Page Load Times', 'Top Google Search Rankings', 'Max User Mobile Conversion'],
    color: 'indigo',
    mockup: (
      <div className="w-full h-full bg-slate-950 rounded-xl p-4 font-sans text-xs text-slate-300 flex flex-col justify-between border border-slate-800">
        <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
          <span className="font-mono text-indigo-400 flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" /> next-lighthouse-audit</span>
          <span className="text-emerald-400 font-mono font-bold text-[10px]">ALL PASS</span>
        </div>
        
        <div className="grid grid-cols-4 gap-2 my-2 text-center">
          {[
            { metric: 'Performance', val: 100, color: 'text-emerald-400 border-emerald-500/30' },
            { metric: 'Accessibility', val: 100, color: 'text-emerald-400 border-emerald-500/30' },
            { metric: 'Best Practice', val: 100, color: 'text-emerald-400 border-emerald-500/30' },
            { metric: 'SEO / AEO', val: 100, color: 'text-emerald-400 border-emerald-500/30' }
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-900/60 p-2 rounded-lg border border-slate-800">
              <span className={`text-base font-bold font-mono block ${item.color}`}>{item.val}%</span>
              <span className="text-[8px] text-slate-400 block tracking-tight truncate">{item.metric}</span>
            </div>
          ))}
        </div>

        <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 font-mono text-[9px] text-slate-400 space-y-1">
          <p>✓ Core Web Vitals: LCP 0.6s / FID 12ms / CLS 0</p>
          <p>✓ Structured JSON-LD FAQ schema generated</p>
        </div>
      </div>
    )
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
    mockup: (
      <div className="w-full h-full flex items-center justify-center p-1 bg-slate-950 rounded-xl border border-slate-800 relative overflow-hidden min-h-[220px]">
        {/* Mock Phone Frame */}
        <div className="w-[130px] h-[210px] bg-slate-900 border-4 border-slate-800 rounded-2xl overflow-hidden p-2 flex flex-col justify-between font-sans text-[8px] text-slate-300">
          <div className="flex justify-between items-center text-slate-500 border-b border-slate-800 pb-1">
            <span>GymPad App</span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
          </div>
          <div className="space-y-1.5 my-2">
            <div className="h-2 w-16 bg-blue-500/20 rounded" />
            <div className="bg-slate-950 p-1 rounded border border-slate-800 flex items-center justify-between">
              <span>Member Check-In</span>
              <span className="text-[6px] text-emerald-400 bg-emerald-500/10 px-1 rounded">OK</span>
            </div>
            <div className="bg-slate-950 p-1 rounded border border-slate-800">
              <span className="block text-slate-500">Diet Routine</span>
              <span className="block text-white font-semibold">Active: High-Protein</span>
            </div>
          </div>
          <div className="bg-blue-600 p-1.5 rounded-lg text-white font-bold text-center select-none text-[8px]">
            CONNECTED TO CLOUD
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'cloud-solutions',
    icon: <CloudLightning className="w-5 h-5" />,
    title: 'Cloud Infrastructure Solutions',
    shortDesc: 'Automated auto-scaling infrastructure deployed securely on AWS & Azure.',
    fullDesc: 'We manage and orchestrate multi-tenant server configurations, setting up containerized Kubernetes pods and robust REST API pipelines to guarantee maximum uptime.',
    features: ['Kubernetes Cluster Design', 'Docker Container Pipelines', 'CI/CD Jenkins/Actions Setups', 'Serverless APIs Operations'],
    techStack: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform'],
    benefits: ['99.99% Guaranteed SLA Uptime', 'Reduced Annual Cloud Costs', 'Automatic Peak Traffic Scaling'],
    color: 'sky',
    mockup: (
      <div className="w-full h-full bg-slate-950 rounded-xl p-4 font-mono text-xs text-slate-350 flex flex-col justify-between border border-slate-800">
        <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
          <span className="text-sky-400 flex items-center gap-1.5"><Layers className="w-3.5 h-3.5" /> aws-cluster-manager</span>
          <span className="text-emerald-400 text-[10px]">Running</span>
        </div>
        <div className="space-y-2 text-[10px] my-1">
          <div className="flex items-center justify-between bg-slate-900 p-1.5 rounded border border-slate-800">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> pod-api-west-1</span>
            <span className="text-slate-400">Load 14%</span>
          </div>
          <div className="flex items-center justify-between bg-slate-900 p-1.5 rounded border border-slate-800">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> pod-api-west-2</span>
            <span className="text-slate-400">Load 18%</span>
          </div>
          <div className="flex items-center justify-between bg-slate-900 p-1.5 rounded border border-slate-800">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> pod-worker-asyn</span>
            <span className="text-blue-400 font-bold">Scaling Up (+1)</span>
          </div>
        </div>
        <div className="text-[9px] text-slate-500 pt-2 border-t border-slate-800 flex justify-between">
          <span>Memory: 4.8GB / 16.0GB</span>
          <span className="text-emerald-400">Health index 99.8%</span>
        </div>
      </div>
    )
  },
  {
    id: 'ai-automation',
    icon: <Cpu className="w-5 h-5" />,
    title: 'AI Integration & Automation',
    shortDesc: 'Multiply operational speed using custom LLM agents and pipeline models.',
    fullDesc: 'We integrate cognitive services, fine-tuned large language model executors, and workflow bots to automate clinical intakes, invoice parsing, and operations.',
    features: ['LLM Workflow Hooking', 'Cognitive Text Extraction', 'Retrieval-Augmented Search (RAG)', 'Automated Slack/Teams Bots'],
    techStack: ['OpenAI API', 'LangChain', 'Python', 'PyTorch', 'Vector DBs'],
    benefits: ['40% Manual Cost Overhead Cuts', 'Zero Data Entry Errors', '24/7 Auto-Pilot Workflows'],
    color: 'emerald',
    mockup: (
      <div className="w-full h-full bg-slate-950 rounded-xl p-4 font-mono text-xs text-slate-350 flex flex-col justify-between border border-slate-800">
        <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
          <span className="text-emerald-400 flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> acutix-ai-pipeline</span>
          <span className="text-indigo-400 animate-pulse">Running</span>
        </div>
        <div className="flex-grow space-y-1.5 text-[9px] my-2 overflow-hidden leading-relaxed">
          <p className="text-indigo-300">&gt;&gt; Extracting clinical metrics from patient scan...</p>
          <p className="text-slate-400">✓ Input file: patient_4021.pdf (OCR read)</p>
          <p className="text-slate-400">✓ Mapping properties: Sperm concentration, morphology</p>
          <p className="text-emerald-400">✓ Generating Semen Analysis structured report (JSON format)</p>
          <p className="text-slate-500">{`{"concentration": "45M/ml", "morphology": "4% Normal"}`}</p>
        </div>
        <div className="p-1 rounded bg-slate-900 text-slate-400 text-[9px] text-center border border-slate-800 font-sans">
          LLM Prompt Confidence Score: <span className="text-emerald-400 font-bold font-mono">99.84%</span>
        </div>
      </div>
    )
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
    mockup: (
      <div className="w-full h-full bg-slate-950 rounded-xl p-4 font-mono text-xs text-slate-350 flex flex-col justify-between border border-slate-800">
        <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
          <span className="text-rose-500 flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" /> acutix-security-scanner</span>
          <span className="text-rose-500 font-bold">MONITORING</span>
        </div>
        <div className="space-y-1 my-2 text-[10px]">
          <p className="flex justify-between border-b border-slate-900 pb-0.5">
            <span>SSL Certification</span>
            <span className="text-emerald-400">Valid (256-bit)</span>
          </p>
          <p className="flex justify-between border-b border-slate-900 pb-0.5">
            <span>Database Encryption</span>
            <span className="text-emerald-400">AES-256 Enabled</span>
          </p>
          <p className="flex justify-between border-b border-slate-900 pb-0.5">
            <span>HIPAA Audit Log</span>
            <span className="text-emerald-400">Operational</span>
          </p>
          <p className="flex justify-between text-rose-400 font-bold animate-pulse">
            <span>Intrusion Attempts</span>
            <span>0 Detected</span>
          </p>
        </div>
        <div className="h-6 bg-emerald-500/10 rounded flex items-center justify-center border border-emerald-500/20 text-emerald-400 text-[10px] font-bold font-sans">
          FIREWALL STATE: SECURE
        </div>
      </div>
    )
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
    <section className="py-28 bg-gradient-to-br from-slate-50 via-cyan-50/30 to-indigo-50/35 relative overflow-hidden">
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
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                    isActive
                      ? svcColors.tabActive
                      : 'bg-white/90 hover:bg-white border-slate-200/80 hover:border-slate-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl border transition-all duration-300 ${
                      isActive ? svcColors.iconActive : svcColors.iconIdle
                    }`}>
                      {svc.icon}
                    </div>
                    <div>
                      <h4 className={`text-base font-bold font-sans transition-colors duration-300 ${
                        isActive ? 'text-slate-950' : 'text-slate-800 group-hover:text-slate-950'
                      }`}>
                        {svc.title}
                      </h4>
                      <p className="text-xs text-slate-500 font-semibold line-clamp-1 mt-0.5">
                        {svc.shortDesc}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4.5 h-4.5 transition-all duration-300 ${
                    isActive ? 'text-slate-900 translate-x-0' : 'text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1'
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

                  {/* Active Visual Mockup */}
                  <div className="md:col-span-6 h-full flex flex-col justify-center min-h-[220px]">
                    {activeSvc.mockup}
                  </div>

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

                  {/* Link action */}
                  <Link 
                    href="/services"
                    className={`group px-5 py-3 rounded-xl font-semibold text-xs tracking-wide transition-all duration-300 shadow-md flex items-center justify-center gap-1.5 ${activeColors.button}`}
                  >
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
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
