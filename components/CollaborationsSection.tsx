'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { sendForm } from '../lib/sendForm';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  Send,
  X,
  School,
  Terminal,
  ArrowRight,
  Image as ImageIcon
} from 'lucide-react';

// Academic Alliance Hub Data in user-requested order:
// 1. VISTAS 2. SRM 3. SA Engineering 4. Jeppiaar
const institutions = [
  {
    id: "vistas",
    name: "Vels Institute of Science Technology & Advanced Studies (VISTAS)",
    location: "Pallavaram, TN",
    desc: "Co-hosts of national initiatives, advanced healthcare AI hackathons, and research mentorship.",
    details: {
      framework: "Advanced academic research and co-venturing alliance. Main partnership items include:\n- Co-hosting of regional hackathons and technology incubation challenges.\n- Research collaboration in machine learning applications within women's health.\n- Development of pilot AI models alongside industry specialists.\n- Mentorship of graduate-level research designs and scientific projects.",
      initiatives: ["MedNexus AI Hackathons", "Healthcare AI Research", "Faculty System Design Workshops"]
    },
    images: {
      mou: "/gallery_02.jpg",
      event1: "/gallery_03.jpg",
      event2: "/gallery_04.jpg"
    },
    logo: "/logo_vistas.png"
  },
  {
    id: "srmv",
    name: "SRM Valliammai Engineering College",
    location: "Kattankulathur, TN",
    desc: "Joint industrial training programs, technical webinars, and emerging talent acceleration.",
    details: {
      framework: "Strategic talent alliance targeting modern web development. Collaborative tracks include:\n- Accelerated industrial full stack development courses.\n- Specialized webinars on AWS cloud integration and containerization.\n- Active faculty development programs on agile software execution.\n- Fast-track placement evaluation pathways for final-year candidates.",
      initiatives: ["Cloud Architecture Webinars", "Fast-track Placement Interviews", "Fullstack Bootcamps"]
    },
    images: {
      mou: "/mou_srmv.jpg",
      event1: "/gallery_05.jpg",
      event2: "/gallery_06.jpg"
    },
    logo: "/logo_srmv.png"
  },
  {
    id: "saec",
    name: "SA Engineering College",
    location: "Chennai, TN",
    desc: "Industry internships, workshops, project mentoring, and technology initiatives.",
    details: {
      framework: "Established a strategic cooperation focused on frontend and fullstack developer preparation. Keys of alliance include:\n- Allocation of semester-long internships for core development teams.\n- Direct mentorship on real-world engineering project lifecycles.\n- On-campus web framework seminars and coding competitions.\n- Direct recruitment channels for outstanding final-year graduates.",
      initiatives: ["React & Node Training", "Final Year Capstone Mentoring", "Intern Cohorts"]
    },
    images: {
      mou: "/mou_saec.png",
      event1: "/gallery_02.jpg",
      event2: "/gallery_03.jpg"
    },
    logo: "/logo_saec.png"
  },
  {
    id: "jit",
    name: "Jeppiaar Institute of Technology",
    location: "Sriperumbudur, TN",
    desc: "Live commercial-grade project immersion, tech meetups, and specialized developer training.",
    details: {
      framework: "Joint innovation incubation pathway targeting mobile and web product engineering. Activities involve:\n- Active training bootcamps using React Native and Flutter environments.\n- Practical engineering sprints inside proprietary SaaS product lines.\n- Campus hackathons with technical evaluations and career fast-tracks.\n- Structured visits to the development head office for project reviews.",
      initiatives: ["Live SaaS Coding Immersion", "Flutter Bootcamps", "Bi-monthly Campus Meetups"]
    },
    images: {
      mou: "/mou_jit.png",
      event1: "/hackathon_jit.jpg",
      event2: "/seminar_jit.jpg"
    },
    logo: "/logo_jit.png"
  }
];

// Color-coded initiatives styles mapping for premium B2B visual tags
const tagStyles: { [key: string]: string } = {
  "MedNexus AI Hackathons": "bg-blue-50 text-blue-700 border-blue-200/60",
  "Healthcare AI Research": "bg-purple-50 text-purple-700 border-purple-200/60",
  "Faculty System Design Workshops": "bg-indigo-50 text-indigo-700 border-indigo-200/60",
  "Cloud Architecture Webinars": "bg-sky-50 text-sky-700 border-sky-200/60",
  "Fast-track Placement Interviews": "bg-emerald-50 text-emerald-700 border-emerald-200/60",
  "Fullstack Bootcamps": "bg-amber-50 text-amber-700 border-amber-200/60",
  "React & Node Training": "bg-blue-50 text-blue-700 border-blue-200/60",
  "Final Year Capstone Mentoring": "bg-rose-50 text-rose-700 border-rose-200/60",
  "Intern Cohorts": "bg-teal-50 text-teal-700 border-teal-200/60",
  "Live SaaS Coding Immersion": "bg-cyan-50 text-cyan-700 border-cyan-200/60",
  "Flutter Bootcamps": "bg-orange-50 text-orange-700 border-orange-200/60",
  "Bi-monthly Campus Meetups": "bg-violet-50 text-violet-700 border-violet-200/60",
};

const CollaborationsSection = () => {
  // Modal states
  const [selectedInst, setSelectedInst] = useState<typeof institutions[0] | null>(null);
  const [activeModal, setActiveModal] = useState<'mou' | null>(null);

  // Form state
  const [mouForm, setMouForm] = useState({
    collegeName: '',
    contactPerson: '',
    designation: '',
    email: '',
    phone: '',
    proposalType: 'Workshop & Training',
    details: ''
  });

  const [submittingMou, setSubmittingMou] = useState(false);

  // Handle Form Inputs
  const handleMouChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setMouForm({ ...mouForm, [e.target.name]: e.target.value });
  };

  // Submit MoU Form
  const handleMouSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingMou(true);
    toast.info('Submitting MoU request...', { autoClose: false, toastId: 'submittingMou' });

    const result = await sendForm({
      ...mouForm,
      type: 'Academic MoU Request',
      to: process.env.EMAIL_RECEIVER
    });

    toast.dismiss('submittingMou');
    setSubmittingMou(false);

    if (result.success) {
      toast.success('Thank you! Your Academic MoU request has been submitted. Our team will contact you shortly.');
      setMouForm({
        collegeName: '',
        contactPerson: '',
        designation: '',
        email: '',
        phone: '',
        proposalType: 'Workshop & Training',
        details: ''
      });
      setActiveModal(null);
    } else {
      toast.error(result.error || 'Failed to submit request. Please try again.');
    }
  };

  return (
    <div className="bg-white min-h-screen text-slate-800 selection:bg-blue-500/20 selection:text-blue-900 relative overflow-hidden font-sans pb-24 pt-32 z-10">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:30px_30px] opacity-70 pointer-events-none z-0"></div>
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500/5 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-indigo-500/5 rounded-full blur-[128px] pointer-events-none"></div>

      {/* College Showcases Grid */}
      <section className="relative z-10 px-6 max-w-7xl mx-auto mb-20 pt-8">
        {/* Header Block */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight uppercase leading-tight">
              Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Alliance Hub</span>
            </h1>
            <p className="text-lg text-slate-550 max-w-3xl mx-auto font-medium leading-relaxed">
              Bridging the gap between commercial software development and hands-on developer training through strategic collaborations with leading institutions.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {institutions.map((inst, idx) => (
            <motion.div
              key={inst.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="bg-slate-50 border border-slate-200/80 hover:border-blue-200 hover:bg-white hover:shadow-lg rounded-3xl p-8 transition-all duration-300 group flex flex-col justify-between shadow-sm cursor-pointer"
            >
              <div>
                {/* Top Header: Logo & Title Layout */}
                <div className="flex items-center gap-4 mb-4">
                  {/* Round profile picture logo container */}
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-200 bg-white relative flex-shrink-0 shadow-3xs group-hover:scale-105 group-hover:rotate-2 transition-transform duration-300">
                    <Image
                      src={inst.logo}
                      alt={`${inst.name} Logo`}
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1 font-mono text-[9px] tracking-wider text-blue-600 uppercase bg-blue-50/50 px-2.5 py-0.5 rounded-full border border-blue-200/60 font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                      {inst.location}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300 mt-1 leading-snug">
                      {inst.name}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 mt-4 leading-relaxed font-medium">
                  {inst.desc}
                </p>
                
                {/* Initiatives/Tags */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {inst.details.initiatives.map((tag) => {
                    const tagClass = tagStyles[tag] || "bg-slate-50 text-slate-600 border-slate-200/60";
                    return (
                      <span 
                        key={tag} 
                        className={`text-[10px] font-mono px-2.5 py-1 rounded-full border shadow-3xs font-semibold tracking-wide transition-colors ${tagClass}`}
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Bottom: View Gallery Button */}
              <button
                onClick={() => setSelectedInst(inst)}
                className="w-full mt-8 px-5 py-3.5 bg-white hover:bg-blue-600 text-blue-600 hover:text-white border border-blue-200 hover:border-blue-600 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-2xs hover:shadow-md cursor-pointer group/btn"
              >
                <ImageIcon className="w-4 h-4 group-hover/btn:rotate-6 transition-transform" />
                View MoU & Event Gallery
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Onboarding CTA Section */}
      <section className="relative z-10 px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto bg-slate-50 border border-slate-200/80 rounded-3xl p-8 sm:p-12 shadow-sm relative overflow-hidden">
          {/* Decorative backdrop gradients */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />

          <div className="relative z-10 text-center space-y-6 max-w-2xl mx-auto">
            <div className="flex justify-center">
              <div className="p-4 bg-blue-50 rounded-2xl text-blue-600 border border-blue-200">
                <School className="w-8 h-8" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Partner With Acutix</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Connect your engineering department with our software labs. Establish a structured MoU for student internships, industrial visits, guest workshops, and curriculum alignment.
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={() => setActiveModal('mou')}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-sm hover:scale-102"
              >
                Initiate Academic MoU <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Modal */}
      <AnimatePresence>
        {selectedInst && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedInst(null)}
            />

            {/* Modal Box */}
            <motion.div
              className="bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 md:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative z-10 text-slate-800"
              initial={{ scale: 0.92, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-6 pb-4 border-b border-slate-200">
                <div>
                  <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest block mb-1 font-bold">
                    Partnership Gallery & MoU details
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {selectedInst.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedInst(null)}
                  className="p-1.5 rounded-full bg-slate-100 border border-slate-200/60 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Layout: Split Grid */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
                {/* Details Section */}
                <div className="md:col-span-2 space-y-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 font-mono text-xs text-slate-650 space-y-3 leading-relaxed h-full">
                    <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-blue-600 font-bold">
                      <Terminal className="w-4 h-4" />
                      <span>COOPERATION_MANIFEST // ACTIVE</span>
                    </div>
                    <p className="whitespace-pre-line leading-relaxed text-slate-600 font-medium font-sans text-sm">
                      {selectedInst.details.framework}
                    </p>
                  </div>
                </div>

                {/* Images Section */}
                <div className="md:col-span-3 space-y-4">
                  {/* Left/Main Column: Official MoU Signing Moment */}
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 group bg-slate-50">
                    <Image
                      src={selectedInst.images.mou}
                      alt="MoU Signing Moment"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent flex items-end p-4">
                      <span className="font-mono text-[9px] text-white bg-blue-600 px-2 py-1 rounded border border-blue-400 uppercase font-semibold">
                        ⚡ MoU Signing Moment
                      </span>
                    </div>
                  </div>

                  {/* Two Smaller Live Campus Photos */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 group bg-slate-50">
                      <Image
                        src={selectedInst.images.event1}
                        alt="Live campus technical seminar"
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-3">
                        <span className="font-mono text-[8px] text-white bg-indigo-600 px-2 py-0.5 rounded uppercase font-semibold">
                          🖥️ Live Seminars
                        </span>
                      </div>
                    </div>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 group bg-slate-50">
                      <Image
                        src={selectedInst.images.event2}
                        alt="Technical hackathon and workshop"
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-3">
                        <span className="font-mono text-[8px] text-white bg-indigo-600 px-2 py-0.5 rounded uppercase font-semibold">
                          ⚙️ Hackathons
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  onClick={() => setSelectedInst(null)}
                  className="bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 transition cursor-pointer font-mono px-5 py-2.5 rounded-xl text-xs font-bold"
                >
                  Close Document
                </button>
                <button
                  onClick={() => {
                    setSelectedInst(null);
                    setMouForm(prev => ({ ...prev, collegeName: selectedInst.name }));
                    setActiveModal('mou');
                  }}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs hover:from-blue-500 hover:to-indigo-500 transition cursor-pointer font-mono flex items-center gap-1.5"
                >
                  Expand Cooperation <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL FORM: INITIATE MOU */}
      <AnimatePresence>
        {activeModal === 'mou' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
            />

            <motion.div
              className="bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 md:p-8 max-w-2xl w-full relative z-10 text-slate-800"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-2 text-slate-900">
                    <School className="text-blue-600 w-6 h-6" /> Initiate Academic MoU
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    Connect your institution with our engineering training framework.
                  </p>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 rounded-full bg-slate-100 border border-slate-200/60 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleMouSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                      Institution Name *
                    </label>
                    <input
                      required
                      type="text"
                      name="collegeName"
                      value={mouForm.collegeName}
                      onChange={handleMouChange}
                      className="block w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-slate-800 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:outline-none transition-all font-sans font-medium shadow-3xs"
                      placeholder="e.g. SRM Valliammai"
                      disabled={submittingMou}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                      Contact Person Name *
                    </label>
                    <input
                      required
                      type="text"
                      name="contactPerson"
                      value={mouForm.contactPerson}
                      onChange={handleMouChange}
                      className="block w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-slate-800 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:outline-none transition-all font-sans font-medium shadow-3xs"
                      placeholder="e.g. Dr. A. Kumar"
                      disabled={submittingMou}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                      Designation *
                    </label>
                    <input
                      required
                      type="text"
                      name="designation"
                      value={mouForm.designation}
                      onChange={handleMouChange}
                      className="block w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-slate-800 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:outline-none transition-all font-sans font-medium shadow-3xs"
                      placeholder="e.g. HOD / Placement Officer"
                      disabled={submittingMou}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={mouForm.email}
                      onChange={handleMouChange}
                      className="block w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-slate-800 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:outline-none transition-all font-sans font-medium shadow-3xs"
                      placeholder="hod.cse@college.edu"
                      disabled={submittingMou}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={mouForm.phone}
                      onChange={handleMouChange}
                      className="block w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-slate-800 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:outline-none transition-all font-sans font-medium shadow-3xs"
                      placeholder="+91 98765 43210"
                      disabled={submittingMou}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                      Cooperation Focus *
                    </label>
                    <select
                      name="proposalType"
                      value={mouForm.proposalType}
                      onChange={handleMouChange}
                      className="block w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-slate-800 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:outline-none transition-all font-sans font-medium shadow-3xs"
                      disabled={submittingMou}
                    >
                      <option>Workshop & Technical Training</option>
                      <option>Semester Internships</option>
                      <option>Joint AI/SaaS Research</option>
                      <option>Comprehensive institutional MoU</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                    Additional Details / Proposals
                  </label>
                  <textarea
                    name="details"
                    rows={4}
                    value={mouForm.details}
                    onChange={handleMouChange}
                    className="block w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-slate-800 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:outline-none transition-all font-sans font-medium shadow-3xs"
                    placeholder="Provide details on target student departments, year, or custom ideas..."
                    disabled={submittingMou}
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 transition cursor-pointer font-mono px-5 py-2.5 rounded-xl text-xs font-bold"
                    disabled={submittingMou}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold px-6 py-2.5 rounded-xl text-xs hover:from-blue-500 hover:to-indigo-500 transition flex items-center gap-1.5 cursor-pointer font-mono"
                    disabled={submittingMou}
                  >
                    {submittingMou ? 'Sending...' : 'Send MoU Request'} <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default CollaborationsSection;
