'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ArrowRight, Code, HeartPulse, Cpu, Globe, Smartphone, Cloud, Layout, BarChart, Server, X, Settings, LayoutDashboard, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const categories = ['All', 'Development', 'Healthcare', 'Cloud', 'AI', 'Analytics', 'UI/UX', 'Digital Marketing'];

const servicesData = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    category: 'Development',
    size: 'large',
    icon: Code,
    image: '/images/services/custom_software.png',
    description: 'Develop secure, scalable, and user-friendly software tailored to your requirements. We build web applications, desktop applications, and enterprise solutions that streamline operations and improve productivity.',
    features: ['Custom Web Applications', 'Desktop Software', 'Enterprise Solutions', 'API Development', 'Third-Party Integrations'],
    tech: ['React', 'Node.js', 'PostgreSQL', 'Next.js'],
    benefits: 'Increase efficiency and reduce operational costs.',
    workflow: 'Requirement Analysis ➔ Architecture Design ➔ Agile Development ➔ QA ➔ Deployment',
    timeline: '3-6 months'
  },
  {
    id: 'healthcare',
    title: 'Healthcare Management Solutions',
    category: 'Healthcare',
    size: 'large',
    icon: HeartPulse,
    image: '/images/services/healthcare.png',
    description: 'We provide comprehensive healthcare software solutions for hospitals, fertility centers, clinics, and diagnostic laboratories with complete patient lifecycle management.',
    features: ['Hospital Management System (HMS)', 'IVF & Fertility Management', 'Laboratory Information System (LIS)', 'Electronic Medical Records (EMR)', 'Appointment & Billing Management'],
    tech: ['Next.js', 'Python', 'AWS Healthcare', 'HL7'],
    benefits: 'Streamline patient care and clinic operations.',
    workflow: 'Compliance Check ➔ UI/UX ➔ Secure Development ➔ HIPAA Audit ➔ Launch',
    timeline: '4-8 months'
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation Solutions',
    category: 'AI',
    size: 'large',
    icon: Cpu,
    image: '/images/services/ai_automation.png',
    description: 'Improve efficiency using Artificial Intelligence and workflow automation tailored to your business.',
    features: ['AI Chatbots', 'Document Automation', 'OCR Processing', 'Predictive Analytics', 'Workflow Automation'],
    tech: ['Python', 'TensorFlow', 'OpenAI API', 'LangChain'],
    benefits: 'Automate repetitive tasks and gain actionable insights.',
    workflow: 'Data Collection ➔ Model Training ➔ Integration ➔ Monitoring',
    timeline: '2-5 months'
  },
  {
    id: 'website',
    title: 'Website Development',
    category: 'Development',
    size: 'medium',
    icon: Globe,
    image: '/images/services/website_development.png',
    description: 'Build modern, responsive, and SEO-friendly websites designed to enhance your online presence and deliver exceptional user experiences.',
    features: ['Corporate Websites', 'Landing Pages', 'Responsive Design', 'CMS Integration', 'Performance Optimization'],
    tech: ['Next.js', 'Tailwind', 'Vercel'],
    benefits: 'Enhance your brand visibility online.',
    workflow: 'Design ➔ Frontend ➔ CMS Setup ➔ Launch',
    timeline: '4-8 weeks'
  },
  {
    id: 'mobile',
    title: 'Mobile Application Development',
    category: 'Development',
    size: 'medium',
    icon: Smartphone,
    image: '/images/services/mobile_development.png',
    description: 'Create high-performance Android and iOS applications that help businesses stay connected with customers anytime, anywhere.',
    features: ['Android Apps', 'iOS Apps', 'Cross-platform Apps', 'API Integration', 'App Maintenance'],
    tech: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
    benefits: 'Engage customers directly on their phones.',
    workflow: 'Prototyping ➔ App Development ➔ App Store Approval',
    timeline: '2-4 months'
  },
  {
    id: 'cloud',
    title: 'Cloud Solutions',
    category: 'Cloud',
    size: 'medium',
    icon: Cloud,
    image: '/images/services/cloud_solutions.png',
    description: 'Secure cloud infrastructure for hosting, storage, backup, and application deployment with high availability and scalability.',
    features: ['Cloud Migration', 'Server Management', 'Backup & Recovery', 'Cloud Security', 'DevOps Deployment'],
    tech: ['AWS', 'Azure', 'Docker', 'Kubernetes'],
    benefits: 'Reduce IT overhead with robust cloud architecture.',
    workflow: 'Assessment ➔ Migration Strategy ➔ Execution ➔ Optimization',
    timeline: '1-3 months'
  },
  {
    id: 'saas',
    title: 'SaaS Product Development',
    category: 'Development',
    size: 'medium',
    icon: LayoutDashboard,
    image: '/images/services/saas_product.png',
    description: 'Transform your business idea into a scalable Software-as-a-Service platform with subscription management and cloud deployment.',
    features: ['Multi-Tenant Architecture', 'Subscription Plans', 'Role-Based Access', 'Secure Authentication', 'Analytics Dashboard'],
    tech: ['Next.js', 'Stripe', 'Supabase', 'Prisma'],
    benefits: 'Create recurring revenue streams with scalable software.',
    workflow: 'MVP Design ➔ Core Development ➔ Billing Integration ➔ Launch',
    timeline: '3-7 months'
  },
  {
    id: 'api',
    title: 'API Integration Services',
    category: 'Development',
    size: 'small',
    icon: Server,
    image: '/images/services/api_integration.png',
    description: 'Connect your applications with third-party services for seamless data exchange and automation.',
    features: ['Payment Gateway', 'SMS Gateway', 'Email Services', 'WhatsApp Integration', 'Government APIs'],
    tech: ['Node.js', 'Express', 'GraphQL', 'REST'],
    benefits: 'Connect your business tools.',
    workflow: 'API Doc Review ➔ Development ➔ Testing',
    timeline: '1-3 weeks'
  },
  {
    id: 'analytics',
    title: 'Data Analytics & Reporting',
    category: 'Analytics',
    size: 'small',
    icon: BarChart,
    image: '/images/services/data_analytics.png',
    description: 'Convert business data into meaningful insights using dashboards and interactive reports.',
    features: ['Real-time Dashboard', 'Business Reports', 'KPI Monitoring', 'Export to PDF & Excel', 'Custom Reports'],
    tech: ['PowerBI', 'Tableau', 'Metabase'],
    benefits: 'Make data-driven decisions.',
    workflow: 'Data Integration ➔ Dashboard Design ➔ Deployment',
    timeline: '1-2 months'
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    category: 'UI/UX',
    size: 'small',
    icon: Layout,
    image: '/images/services/uiux_design.png',
    description: 'Design intuitive and engaging user interfaces that improve customer satisfaction and increase productivity.',
    features: ['Wireframing', 'Prototyping', 'User Research', 'Dashboard Design', 'Mobile UI Design'],
    tech: ['Figma', 'Framer', 'Adobe XD'],
    benefits: 'Boost user engagement.',
    workflow: 'Research ➔ Wireframe ➔ Visual Design ➔ Handoff',
    timeline: '2-6 weeks'
  },
  {
    id: 'maintenance',
    title: 'Software Maintenance & Support',
    category: 'Development',
    size: 'small',
    icon: Settings,
    image: '/images/services/software_maintenance.png',
    description: 'Keep your software updated, secure, and running smoothly with continuous monitoring and technical support.',
    features: ['Bug Fixes', 'Performance Optimization', 'Security Updates', 'Version Upgrades', 'Technical Support'],
    tech: ['Datadog', 'Sentry', 'New Relic'],
    benefits: 'Ensure maximum uptime and reliability.',
    workflow: 'Monitoring ➔ Incident Response ➔ Patch Deployment ➔ Reporting',
    timeline: 'Ongoing'
  },
  {
    id: 'digital-marketing-seo',
    title: 'Digital Marketing & SEO Solutions',
    category: 'Digital Marketing',
    size: 'medium',
    icon: TrendingUp,
    image: '/images/services/website_development.png',
    description: 'Accelerate online visibility, organic clinic and B2B leads, and brand authority with technical SEO, healthcare content strategy, social campaigns, and analytics-driven optimization.',
    features: ['Technical & On-Page SEO', 'Healthcare & Local Search SEO', 'Content & Social Media Growth', 'Schema & Answer Engine Optimization', 'GA4 & Conversion Tracking'],
    tech: ['Google Analytics 4', 'Search Console', 'Structured Data', 'Core Web Vitals'],
    benefits: 'Increase qualified organic traffic and measurable lead conversions.',
    workflow: 'SEO & Funnel Audit ➔ Keyword & Content Strategy ➔ On-Page Optimization ➔ Performance Analytics',
    timeline: 'Ongoing / Monthly Retainer'
  }
];

export default function ServicesBentoGrid() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const filteredServices = servicesData.filter(
    (s) => activeFilter === 'All' || s.category === activeFilter
  );

  return (
    <section className="py-24 bg-white relative" id="services-bento">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 uppercase tracking-tight">Our Services</h2>
          
          {/* Filter Chips */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeFilter === cat 
                    ? 'bg-[#06132B] text-white shadow-sm' 
                    : 'bg-slate-50 text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(300px,auto)]">
          <AnimatePresence>
            {filteredServices.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, type: "spring" }}
                  key={service.id}
                  id={`service-${service.id}`}
                  onClick={() => setExpandedCard(service.id)}
                  className={`group relative rounded-3xl p-6 sm:p-7 bg-slate-50 border border-slate-200/80 cursor-pointer overflow-hidden transition-all duration-500 hover:shadow-lg hover:-translate-y-2 hover:border-slate-300 hover:bg-white flex flex-col justify-between ${
                    service.size === 'large' ? 'md:col-span-2 lg:col-span-2 row-span-2' :
                    service.size === 'medium' ? 'md:col-span-2 lg:col-span-2 row-span-1' :
                    'col-span-1 row-span-1'
                  }`}
                >
                  {/* Neutral Hover Highlight (No blue wash) */}
                  <div className="absolute inset-0 bg-slate-900/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
                  
                  {/* Clean Mockup Frame on Bottom Right */}
                  {service.image && service.size !== 'small' && (
                    <div className="absolute bottom-0 right-0 w-[42%] h-[68%] rounded-tl-2xl border-t border-l border-slate-200/80 bg-white overflow-hidden shadow-xs transition-all duration-500 group-hover:shadow-md group-hover:scale-[1.03] group-hover:-translate-x-1 group-hover:-translate-y-1 origin-bottom-right z-0">
                      <Image 
                        src={service.image} 
                        alt={service.title} 
                        fill 
                        className="object-cover object-left-top p-1 bg-slate-50"
                      />
                    </div>
                  )}
                  
                  <div
                    className={`relative z-20 flex flex-col h-full ${
                      service.size === 'large' ? 'justify-between gap-6' : 'justify-between'
                    } ${service.image && service.size !== 'small' ? 'max-w-[54%]' : 'w-full'}`}
                  >
                    <div>
                      {service.size === 'small' && service.image ? (
                        <div className="relative w-full h-32 rounded-2xl overflow-hidden border border-slate-200/80 bg-white mb-3.5 shadow-2xs">
                          <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 25vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-2.5 left-2.5 w-9 h-9 rounded-xl bg-white/95 border border-slate-200 flex items-center justify-center shadow-sm">
                            <Icon className="w-4 h-4 text-[#06132B]" />
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`${
                            service.size === 'large' ? 'w-14 h-14 mb-5' : 'w-11 h-11 mb-3.5'
                          } rounded-2xl bg-white border border-slate-200 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-2xs`}
                        >
                          <Icon className={`${service.size === 'large' ? 'w-7 h-7' : 'w-5 h-5'} text-[#06132B]`} />
                        </div>
                      )}
                      <h3
                        className={`font-extrabold text-slate-900 mb-2 leading-snug group-hover:text-black transition-colors ${
                          service.size === 'large' ? 'text-2xl sm:text-3xl mb-3' : 'text-lg sm:text-xl'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`text-slate-600 font-medium leading-relaxed ${
                          service.size === 'large'
                            ? 'text-sm sm:text-base'
                            : 'text-sm line-clamp-2 mb-3'
                        }`}
                      >
                        {service.description}
                      </p>

                      {service.size === 'large' && (
                        <div className="mt-5 space-y-3">
                          <div className="rounded-xl bg-white/90 border border-slate-200/90 px-4 py-3 text-xs text-slate-700 font-medium">
                            <span className="font-bold text-slate-900">Outcome: </span>
                            {service.benefits}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {service.features.map((f) => (
                              <span
                                key={f}
                                className="px-3 py-1 bg-white text-slate-700 text-xs rounded-full border border-slate-200 font-medium"
                              >
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-2">
                      {service.size === 'medium' && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {service.features.slice(0, 3).map((f) => (
                            <span
                              key={f}
                              className="px-2.5 py-0.5 bg-white text-slate-600 text-[11px] rounded-full border border-slate-200 font-medium"
                            >
                              {f}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center text-slate-900 text-sm font-bold group-hover:text-black">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Modal / Expanded State */}
        <AnimatePresence>
          {expandedCard && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 pt-24 pb-6 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setExpandedCard(null)}
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white border border-slate-200 rounded-3xl w-full max-w-4xl max-h-[82vh] overflow-y-auto shadow-2xl relative text-slate-800"
              >
                {servicesData.filter(s => s.id === expandedCard).map(s => (
                  <div key={s.id} className="p-8 md:p-12">
                    <button 
                      onClick={() => setExpandedCard(null)}
                      aria-label="Close service details"
                      className="sticky top-0 float-right p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors cursor-pointer"
                    >
                      <X className="w-6 h-6" />
                    </button>
                    
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                        <s.icon className="w-8 h-8 text-[#06132B]" />
                      </div>
                      <div>
                        <span className="text-slate-600 text-xs font-bold uppercase tracking-wider">{s.category}</span>
                        <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 mt-1 uppercase tracking-tight">{s.title}</h2>
                      </div>
                    </div>

                    <p className="text-slate-600 text-lg mb-8 leading-relaxed font-medium">{s.description}</p>
                    
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                        <h4 className="text-slate-900 font-bold mb-4">Technology Stack</h4>
                        <div className="flex flex-wrap gap-2">
                          {s.tech.map(t => (
                            <span key={t} className="px-3 py-1 bg-white text-slate-700 text-sm rounded-lg border border-slate-200 shadow-3xs">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                        <h4 className="text-slate-900 font-bold mb-4">Business Benefits</h4>
                        <p className="text-slate-600 text-sm font-medium leading-relaxed">{s.benefits}</p>
                      </div>
                    </div>

                    <div className="mb-10">
                      <h4 className="text-slate-900 font-bold mb-4">Development Workflow</h4>
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <p className="text-slate-800 text-sm font-mono font-semibold">{s.workflow}</p>
                      </div>
                      <p className="text-slate-500 text-sm mt-3 font-semibold">Estimated Timeline: <span className="text-slate-800 font-bold">{s.timeline}</span></p>
                    </div>

                    <div className="flex justify-end">
                      <Link
                        href={`/contact?subject=${encodeURIComponent(s.title)}`}
                        className="px-8 py-3 bg-[#06132B] hover:bg-black text-white rounded-xl font-bold shadow-md transition-colors cursor-pointer"
                      >
                        Get Quote
                      </Link>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
