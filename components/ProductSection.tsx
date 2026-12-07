'use client';
 
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
    Activity,
    Hospital,
    HeartPulse,
    CheckCircle2,
    ChevronRight,
    ShieldCheck,
    Users,
    LayoutDashboard,
    Clock,
    FileText,
    BadgeCheck,
    Car,
    Package
} from 'lucide-react';

const products = [
    {
        id: 'ferticare',
        name: 'FertiCare',
        icon: <HeartPulse className="w-10 h-10 text-rose-500" />,
        tagline: 'Fertility & Women\'s Health',
        summary: 'FertiCare is a comprehensive clinic management platform designed for Obstetricians & Gynecologists (OBG), Fertility Specialists, IVF Centres, and Women\'s Healthcare Clinics.',
        image: '/ascas.png',
        themeColor: 'rose',
        accentColor: '#f43f5e',
        techStack: ['Next.js', 'React', 'Node.js', 'AWS'],
        features: [
            {
                title: 'Patient Management',
                desc: 'Digital patient registration, couple-based records, Electronic Medical Records (EMR), medical history tracking, and document storage.',
                icon: <Users className="w-5 h-5" />
            },
            {
                title: 'Fertility Tracking',
                desc: 'Monitor Ovulation Induction (OI), Intrauterine Insemination (IUI), and In Vitro Fertilization (IVF) cycles with treatment history.',
                icon: <Activity className="w-5 h-5" />
            },
            {
                title: 'Lab & Billing',
                desc: 'Investigation tracking, lab report management, semen analysis, DFI reports, package tracking, and payment collection.',
                icon: <FileText className="w-5 h-5" />
            }
        ],
        highlights: ['Couple-Based EMR', 'IUI/IVF Tracking', 'Semen & DFI Reports', 'WhatsApp Reminders']
    },
    {
        id: 'gym-pad',
        name: 'GymPad',
        icon: <Activity className="w-10 h-10 text-blue-500" />,
        tagline: 'Smart Fitness Management',
        summary: 'GymPad is a comprehensive gym management platform designed to centralize gym operations, automate subscriptions, coordinate trainers, and deliver a better member experience.',
        image: '/fithub.png',
        themeColor: 'blue',
        accentColor: '#3b82f6',
        features: [
            {
                title: 'Trainee Portal',
                desc: 'Manage fitness journey, enroll in goal-aligned subscriptions, book training slots, track attendance, and monitor physical progress.',
                icon: <Users className="w-5 h-5" />
            },
            {
                title: 'Trainer Dashboard',
                desc: 'View assigned trainees and schedules, manage daily attendance, create/update diet charts, and monitor performance metrics.',
                icon: <LayoutDashboard className="w-5 h-5" />
            },
            {
                title: 'Admin Control Center',
                desc: 'Full oversight of gym operations: add/update/remove trainers, manage memberships, monitor overall attendance, and maintain operational consistency.',
                icon: <BadgeCheck className="w-5 h-5" />
            }
        ],
        highlights: ['Goal-Aligned Subscriptions', 'Integrated Trainer Chat', 'Real-time Slot Booking', 'Direct Trainer Guidance']
    },
    {
        id: 'motor-consult',
        name: 'MotorConsult',
        icon: <Car className="w-10 h-10 text-amber-500" />,
        tagline: 'Insurance & Vehicle Consulting',
        summary: 'MotorConsult is a comprehensive business management platform designed for motor insurance consultants, vehicle brokers, RTO agents, and automotive service professionals.',
        image: '/02.jpg',
        themeColor: 'amber',
        accentColor: '#f59e0b',
        features: [
            {
                title: 'Policy Management',
                desc: 'Track new policy registration, manage renewals, multiple providers, and policy history with automated alerts.',
                icon: <FileText className="w-5 h-5" />
            },
            {
                title: 'Claims Tracking',
                desc: 'Digital claim registration, documentation uploads, real-time status tracking, and claim settlement records.',
                icon: <Clock className="w-5 h-5" />
            },
            {
                title: 'Commission Tracker',
                desc: 'Monitor service charges, commission tracking, payment management, and comprehensive revenue analytics.',
                icon: <LayoutDashboard className="w-5 h-5" />
            }
        ],
        highlights: ['Automated Renewal Alerts', 'Claims Management', 'WhatsApp Notifications', 'Revenue & Commission']
    },
    {
        id: 'box-care',
        name: 'BoxCare',
        icon: <Package className="w-10 h-10 text-purple-500" />,
        tagline: 'CRM & E-Commerce for Packaging',
        summary: 'BoxCare is a specialized CRM and e-commerce platform designed for corrugated box manufacturers, carton box manufacturers, and custom box suppliers.',
        image: '/03.jpg',
        themeColor: 'purple',
        accentColor: '#a855f7',
        features: [
            {
                title: 'Quotation Engine',
                desc: 'Generate professional custom box quotations, support product-based pricing, and run quick approval workflows.',
                icon: <FileText className="w-5 h-5" />
            },
            {
                title: 'E-Commerce Portal',
                desc: 'Self-service portal with product catalogs, custom order requests, online enquiry submissions, and tracking.',
                icon: <LayoutDashboard className="w-5 h-5" />
            },
            {
                title: 'CRM & Order Pipeline',
                desc: 'Sales lead management, quotation-to-order conversion, production team access, and delivery status tracking.',
                icon: <Users className="w-5 h-5" />
            }
        ],
        highlights: ['CRM + E-Commerce Portal', 'Quotation Automation', 'Inventory Raw Materials', 'WhatsApp Order Updates']
    },
    {
        id: 'clinic-cms',
        name: 'Clinic CMS',
        icon: <Hospital className="w-10 h-10 text-emerald-500" />,
        tagline: 'Efficiency & Patient Care',
        summary: 'A comprehensive role-based digital platform designed to centralize client onboarding, scheduling, and communication while ensuring data integrity.',
        image: '/01.jpg',
        themeColor: 'emerald',
        accentColor: '#10b981',
        features: [
            {
                title: 'Client Self-Service',
                desc: 'Schedule appointments based on real-time availability, securely access shared documents through verification, and monitor request statuses.',
                icon: <Clock className="w-5 h-5" />
            },
            {
                title: 'Staff/User Portal',
                desc: 'Manage assigned clients, update records, upload reports, and maintain consistent communication with automated status notifications.',
                icon: <FileText className="w-5 h-5" />
            },
            {
                title: 'Admin Command Layer',
                desc: 'Manage users and roles, configure complex workflows, monitor system health, and enforce strict data security and compliance protocols.',
                icon: <ShieldCheck className="w-5 h-5" />
            }
        ],
        highlights: ['Secure Onboarding', 'Verified Doc Access', 'Automated Notifications', 'Workflow Configuration']
    }
];

const getTaglineColor = (color: string) => {
    switch (color) {
        case 'rose': return 'text-rose-600';
        case 'blue': return 'text-blue-600';
        case 'amber': return 'text-amber-600';
        case 'purple': return 'text-purple-600';
        case 'emerald': return 'text-emerald-600';
        default: return 'text-blue-600';
    }
};

const ProductSection = () => {
    return (
        <div className="bg-white min-h-screen text-slate-800 selection:bg-blue-500/20 selection:text-blue-900 pt-32 pb-12 overflow-x-hidden relative">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:30px_30px] opacity-70 pointer-events-none z-0" />
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-400/5 rounded-full filter blur-[128px] pointer-events-none" />
            <div className="absolute top-1/3 -right-32 w-96 h-96 bg-indigo-400/5 rounded-full filter blur-[128px] pointer-events-none" />

            {/* Centered Header (Matches Services Design) */}
            <section className="relative pt-0 pb-4 z-10">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12"
                    >
                        <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight flex items-center justify-center gap-2 uppercase">
                            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Product Suite</span>
                        </h1>
                        <p className="text-lg text-slate-600 max-w-4xl mx-auto font-medium leading-relaxed">
                            The Acutix Product Suite provides scalable, web-based solutions designed to optimize operational efficiency and standardize digital workflows. Built with secure role-based access and long-term adaptability, each product represents a premium enterprise software platform.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Products Grid */}
            <section className="pb-12 container mx-auto px-6 z-10 relative">
                <div className="space-y-24">
                    {products.map((product, pIdx) => (
                        <div key={product.id} className="relative group overflow-hidden">
                            {/* Product Background Accents */}
                            <div className={`absolute -inset-10 bg-${product.themeColor}-500/5 rounded-[4rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000`} />

                            <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start relative z-10">
                                {/* Visual Side */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    className={`lg:col-span-6 ${pIdx % 2 === 1 ? 'lg:order-last' : ''}`}
                                >
                                    <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-lg border border-slate-200 bg-slate-50 hover:border-blue-200 hover:shadow-xl transition-all duration-300">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-contain p-2 group-hover:scale-105 transition-transform duration-700 ease-out"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-100/40 via-transparent to-transparent opacity-40" />

                                        {/* Floating Tech Badges (Specialized for ASCAS) */}
                                        {product.techStack && (
                                            <div className="absolute bottom-8 left-8 flex gap-3">
                                                {product.techStack.map(tech => (
                                                    <div key={tech} className="px-3 py-1.5 bg-white rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-700 border border-slate-200 shadow-sm">
                                                        {tech}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Highlights Grid */}
                                    <div className="mt-8 grid grid-cols-2 gap-4">
                                        {product.highlights.map((h) => (
                                            <div key={h} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 shadow-sm transition-all hover:translate-y-[-2px] hover:border-blue-200 hover:bg-white hover:shadow-md duration-300">
                                                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                                <span className="text-sm font-semibold text-slate-700">{h}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Content Side */}
                                <div className="lg:col-span-6 space-y-10 pt-4">
                                    <motion.div
                                        initial={{ opacity: 0, x: pIdx % 2 === 0 ? 30 : -30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        className="space-y-6"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm">
                                                {product.icon}
                                            </div>
                                            <div>
                                                <span className={`${getTaglineColor(product.themeColor)} text-xs font-bold uppercase tracking-[0.2em] mb-1 block`}>
                                                    {product.tagline}
                                                </span>
                                                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight uppercase">
                                                    {product.name}
                                                </h2>
                                            </div>
                                        </div>
                                        <p className="text-xl text-slate-600 font-medium leading-relaxed">
                                            {product.summary}
                                        </p>
                                    </motion.div>

                                    {/* Bento Style Bento Grid for Features */}
                                    <div className="grid gap-4">
                                        {product.features.map((feature, i) => (
                                            <motion.div
                                                key={feature.title}
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: i * 0.1 }}
                                                className="group/card flex gap-5 p-6 rounded-[2rem] bg-slate-50 border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 hover:bg-white transition-all duration-300 relative overflow-hidden text-slate-800"
                                            >
                                                <div className={`absolute top-0 right-0 w-32 h-32 bg-${product.themeColor}-500/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover/card:bg-${product.themeColor}-500/10 transition-colors`} />
                                                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-2xl bg-white text-slate-400 group-hover/card:bg-blue-50 group-hover/card:text-blue-600 transition-colors border border-slate-200 shadow-2xs">
                                                    {feature.icon}
                                                </div>
                                                <div className="space-y-1 relative z-10">
                                                    <h4 className="text-lg font-bold text-slate-900 uppercase tracking-tight group-hover/card:text-blue-600 transition-colors">{feature.title}</h4>
                                                    <p className="text-slate-500 text-sm leading-relaxed font-medium">{feature.desc}</p>
                                                </div>
                                                <div className="ml-auto opacity-0 group-hover/card:opacity-100 transition-opacity self-center">
                                                    <ChevronRight className="w-5 h-5 text-blue-500" />
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default ProductSection;
