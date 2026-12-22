'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Check,
  Building2,
  GraduationCap,
} from 'lucide-react';

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  website: string;
}

type FormErrors = Partial<Record<keyof ContactFormState, string>>;

const initialForm: ContactFormState = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  subject: '',
  message: '',
  website: '',
};

const OFFICE_ADDRESS_LINE =
  'Acutix Soft LLP, No: 4/110, 4th Cross, Kalathumettu Street, Kottivakkam, Chennai 600041';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=No+4%2F110%2C+4th+Cross%2C+Kalathumettu+Street%2C+Kottivakkam%2C+Chennai+600041';

const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=No%204%2F110%2C%204th%20Cross%2C%20Kalathumettu%20Street%2C%20Kottivakkam%2C%20Chennai%20600041&t=&z=15&ie=UTF8&iwloc=&output=embed';

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

const WHY_CONTACT_ITEMS = [
  {
    image: '/images/why-contact/innovative-solutions.png',
    title: 'Innovative Solutions',
    description:
      'Modern SaaS platforms, custom web applications, and mobile products engineered for long-term scalability.',
  },
  {
    image: '/images/why-contact/expert-team.png',
    title: 'Expert Team',
    description:
      'Dedicated engineers and architects bringing commercial software experience across healthcare, fitness, and enterprise.',
  },
  {
    image: '/images/why-contact/reliable-support.png',
    title: 'Reliable Support',
    description:
      'Consistent communication, structured maintenance, and dependable technical assistance from launch through growth.',
  },
  {
    image: '/images/why-contact/customer-focused.png',
    title: 'Customer-Focused Approach',
    description:
      'Practical software workflows tailored directly around your business goals, operational needs, and timeline.',
  },
];

const INQUIRY_TRACKS = [
  {
    id: 'enterprise',
    title: 'Enterprise & SaaS Inquiries',
    subtitle: 'Product demos, custom platforms, and cloud integrations.',
    icon: Building2,
    keyPoints: [
      {
        id: 'saas-demos',
        label: 'SaaS Product Demos',
        detail: 'Walkthroughs for FertiCare, GymPad, MotorConsult, BoxCare, and AcuCare.',
        subjectValue: 'SaaS Product Demo Inquiry',
      },
      {
        id: 'custom-platforms',
        label: 'Custom Platforms & Mobile Apps',
        detail: 'Scalable Next.js, React, Node.js, and cross-platform mobile builds.',
        subjectValue: 'Custom Software Development',
      },
      {
        id: 'cloud-integrations',
        label: 'Cloud & API Integrations',
        detail: 'AWS cloud infrastructure, REST APIs, and workflow automation.',
        subjectValue: 'Cloud & API Integration',
      },
    ],
  },
  {
    id: 'academic',
    title: 'Academic & Talent Programs',
    subtitle: 'Internships, Tech Meetups & Events, and industrial visits.',
    icon: GraduationCap,
    keyPoints: [
      {
        id: 'internships',
        label: 'Live Project Internships',
        detail: 'Practical commercial-grade software training with senior mentorship.',
        subjectValue: 'Internship Opportunity Inquiry',
      },
      {
        id: 'tech-meetups',
        label: 'Tech Meetups & Events',
        detail: 'Expert-led sessions on modern web, cloud, and emerging technologies.',
        subjectValue: 'Tech Meetups & Events Request',
      },
      {
        id: 'industrial-visits',
        label: 'Industrial Visits & Campus MoUs',
        detail: 'Structured industry visits and academic partnership programs.',
        subjectValue: 'Industrial Visit & Collaboration',
      },
    ],
  },
];

const ContactSection = () => {
  const [form, setForm] = useState<ContactFormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState<'enterprise' | 'academic'>('enterprise');
  const [selectedKeyPoint, setSelectedKeyPoint] = useState<string | null>(null);

  const activeTrack =
    INQUIRY_TRACKS.find((track) => track.id === activeTrackId) ?? INQUIRY_TRACKS[0];

  // Support pre-filled ?subject= query param (e.g., from Book a Demo CTA)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const subjectParam = params.get('subject');
    if (subjectParam) {
      setForm((prev) => (prev.subject ? prev : { ...prev, subject: subjectParam }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const validateForm = (values: ContactFormState): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = values.fullName.trim();
    const trimmedEmail = values.email.trim();
    const trimmedPhone = values.phone.trim();
    const trimmedSubject = values.subject.trim();
    const trimmedMessage = values.message.trim();

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (!trimmedPhone) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (!trimmedSubject || trimmedSubject.length < 2) {
      nextErrors.subject = 'Please enter a subject.';
    }

    if (!trimmedMessage || trimmedMessage.length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus({
        type: 'error',
        message: 'Please review the highlighted fields and try again.',
      });
      return;
    }

    setSubmitting(true);
    setSubmitStatus(null);
    toast.info('Sending your message...', { autoClose: false, toastId: 'submitting' });

    const inquiryCategory =
      activeTrackId === 'academic' ? 'Academic & Talent' : 'Enterprise & SaaS';

    let isSuccess = false;
    let errorMsg = 'Failed to send your message. Please try again.';

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          companyName: form.company.trim(),
          inquiryCategory,
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      });

      const responseData = (await response.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
        message?: string;
      } | null;

      if (response.ok && responseData?.success === true) {
        isSuccess = true;
      } else if (responseData?.error) {
        errorMsg = responseData.error;
      } else if (responseData?.message) {
        errorMsg = responseData.message;
      }
    } catch {
      errorMsg = 'Network error while sending your message. Please try again.';
    }

    toast.dismiss('submitting');
    setSubmitting(false);

    if (isSuccess) {
      setForm(initialForm);
      setErrors({});
      setSelectedKeyPoint(null);
      setSubmitStatus({
        type: 'success',
        message:
          'Thank you for reaching out. Your message has been sent and our team will respond promptly.',
      });
      toast.success('Thank you! Your message has been sent.');
    } else {
      setSubmitStatus({
        type: 'error',
        message: errorMsg,
      });
      toast.error(errorMsg);
    }
  };

  const handleSelectKeyPoint = (keyPointId: string, subjectValue: string) => {
    setSelectedKeyPoint(keyPointId);
    setForm((prev) => ({ ...prev, subject: subjectValue }));
    if (errors.subject) {
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(OFFICE_ADDRESS_LINE);
      setCopiedAddress(true);
      toast.success('Office address copied to clipboard.');
      setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      toast.error('Unable to copy address.');
    }
  };

  const inputBaseClass = (hasError: boolean) =>
    `mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#888888] transition-colors duration-200 focus:outline-none ${
      hasError
        ? 'border-[#111111] ring-1 ring-[#111111]'
        : 'border-[#B0B0B0] hover:border-[#666666] focus:border-[#111111] focus:ring-1 focus:ring-[#111111]'
    }`;

  return (
    <div
      className="bg-white text-[#111111]"
      style={{
        fontFamily:
          "'Plus Jakarta Sans', 'Inter', var(--font-geist-sans), system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      {/* 1. Hero Section */}
      <section className="pt-36 pb-16 sm:pt-44 sm:pb-20 border-b border-[#B8B8B8]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_SMOOTH }}
              className="lg:col-span-7"
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#666666] mb-5">
                LET&apos;S CONNECT
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] leading-[1.08] mb-6">
                Let&apos;s Build Something Great Together.
              </h1>
              <p className="text-lg sm:text-xl text-[#666666] leading-relaxed max-w-2xl font-normal">
                Have an idea, a project, or a question? We&apos;re here to help. Connect with Acutix and let&apos;s turn your vision into reality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_SMOOTH }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="w-full max-w-[380px] sm:max-w-[420px]">
                <Image
                  src="/images/contact-support.jpg"
                  alt="Acutix customer consultation and support"
                  width={928}
                  height={796}
                  priority
                  className="w-full h-auto object-contain"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Contact Information + 3. Contact Form */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Four Minimal Contact Information Blocks */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16 sm:mb-20"
          >
            {/* Email Address */}
            <a
              href="mailto:contact@acutixsoft.com"
              className="group rounded-2xl border border-[#B8B8B8] bg-white p-6 transition-all duration-200 hover:border-[#111111]"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600 transition-colors duration-200 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                <Mail className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
                Email Address
              </p>
              <p className="text-sm sm:text-base font-semibold text-[#111111] break-all">
                contact@acutixsoft.com
              </p>
            </a>

            {/* Phone Number */}
            <a
              href="tel:+916369936706"
              className="group rounded-2xl border border-[#B8B8B8] bg-white p-6 transition-all duration-200 hover:border-[#111111]"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600 transition-colors duration-200 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white">
                <Phone className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
                Phone Number
              </p>
              <p className="text-sm sm:text-base font-semibold text-[#111111]">
                +91 6369936706
              </p>
            </a>

            {/* Office Location */}
            <a
              href="#office-location"
              className="group rounded-2xl border border-[#B8B8B8] bg-white p-6 transition-all duration-200 hover:border-[#111111]"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 transition-colors duration-200 group-hover:border-rose-600 group-hover:bg-rose-600 group-hover:text-white">
                <MapPin className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
                Office Location
              </p>
              <p className="text-sm font-semibold text-[#111111] leading-snug">
                Kottivakkam, Chennai 600041
              </p>
            </a>

            {/* Business Hours */}
            <div className="group rounded-2xl border border-[#B8B8B8] bg-white p-6 transition-all duration-200 hover:border-[#111111]">
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-600 transition-colors duration-200 group-hover:border-amber-600 group-hover:bg-amber-600 group-hover:text-white">
                <Clock className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
                Business Hours
              </p>
              <p className="text-sm font-semibold text-[#111111] leading-snug">
                Chennai, IST · By Appointment
              </p>
            </div>
          </motion.div>

          {/* Main Contact Form Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Editorial Intro + Interactive Track Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE_SMOOTH }}
              className="lg:col-span-5 flex flex-col space-y-5"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#666666] mb-2.5">
                  DIRECT INQUIRY
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-tight">
                  Start a conversation with our team.
                </h2>
              </div>
              <p className="text-base text-[#666666] leading-relaxed">
                Share a brief overview of your requirements—whether you&apos;re exploring our proprietary SaaS products, custom software development, or technical collaboration.
              </p>

              <div className="border-t border-[#B8B8B8] pt-5 flex-1 flex flex-col space-y-4">
                {/* Interactive Tab Switcher: Enterprise & SaaS vs Academic & Talent */}
                <div
                  role="tablist"
                  aria-label="Inquiry tracks"
                  className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#B8B8B8] bg-[#F5F5F5] p-1"
                >
                  {INQUIRY_TRACKS.map((track) => {
                    const TabIcon = track.icon;
                    const isTabActive = activeTrackId === track.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        role="tab"
                        aria-selected={isTabActive}
                        onClick={() => setActiveTrackId(track.id as 'enterprise' | 'academic')}
                        className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition-all duration-200 cursor-pointer ${
                          isTabActive
                            ? 'bg-[#111111] text-white shadow-xs'
                            : 'text-[#111111] hover:bg-white'
                        }`}
                      >
                        <TabIcon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                        <span className="truncate">
                          {track.id === 'enterprise' ? 'Enterprise & SaaS' : 'Academic & Talent'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Inquiry Track Card (fills vertical height cleanly beside the form) */}
                {(() => {
                  const TrackIcon = activeTrack.icon;
                  return (
                    <div
                      role="tabpanel"
                      className="flex-1 flex flex-col justify-between rounded-2xl border border-[#B8B8B8] bg-white p-5 transition-colors duration-200 hover:border-[#111111]"
                    >
                      <div>
                        <div className="flex items-start gap-3.5 mb-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4D4D4] bg-[#F5F5F5] text-[#111111]">
                            <TrackIcon className="h-5 w-5" strokeWidth={1.75} />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-[#111111] leading-snug">
                              {activeTrack.title}
                            </h3>
                            <p className="text-xs text-[#666666] leading-relaxed mt-0.5">
                              {activeTrack.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          {activeTrack.keyPoints.map((kp) => {
                            const isSelected = selectedKeyPoint === kp.id;
                            return (
                              <button
                                key={kp.id}
                                type="button"
                                onClick={() => handleSelectKeyPoint(kp.id, kp.subjectValue)}
                                aria-pressed={isSelected}
                                className={`w-full text-left rounded-xl border px-3.5 py-2.5 transition-all duration-200 cursor-pointer flex items-start justify-between gap-3 ${
                                  isSelected
                                    ? 'border-[#111111] bg-[#111111] text-white'
                                    : 'border-[#D4D4D4] bg-[#FAFAFA] text-[#111111] hover:border-[#111111] hover:bg-white'
                                }`}
                              >
                                <div>
                                  <span className="block text-xs font-bold leading-snug">
                                    {kp.label}
                                  </span>
                                  <span
                                    className={`block text-[11px] leading-relaxed mt-0.5 ${
                                      isSelected ? 'text-neutral-300' : 'text-[#666666]'
                                    }`}
                                  >
                                    {kp.detail}
                                  </span>
                                </div>
                                <span
                                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                    isSelected
                                      ? 'border-white bg-white text-[#111111]'
                                      : 'border-[#B8B8B8] bg-white text-[#111111]'
                                  }`}
                                >
                                  {isSelected ? (
                                    <Check className="h-3 w-3" strokeWidth={2.5} />
                                  ) : (
                                    <ArrowRight className="h-3 w-3" strokeWidth={2} />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <p className="mt-4 pt-3 border-t border-[#E5E5E5] text-[11px] text-[#666666]">
                        Click any topic above to pre-fill the inquiry subject in the form.
                      </p>
                    </div>
                  );
                })()}
              </div>
            </motion.div>

            {/* Right Minimalist Contact Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_SMOOTH }}
              className="lg:col-span-7 flex flex-col rounded-2xl border border-[#A3A3A3] bg-white p-6 sm:p-10"
            >
              <form className="flex-1 flex flex-col justify-between space-y-6" onSubmit={handleSubmit} noValidate>
                {/* Honeypot field for spam protection */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                    >
                      Full Name <span className="text-[#111111]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={handleChange}
                      className={inputBaseClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && (
                      <p id="error-fullName" className="mt-1.5 text-xs font-medium text-[#111111]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                    >
                      Email Address <span className="text-[#111111]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={handleChange}
                      className={inputBaseClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs font-medium text-[#111111]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                    >
                      Phone Number <span className="text-[#111111]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      placeholder="+91 00000 00000"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputBaseClass(Boolean(errors.phone))}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs font-medium text-[#111111]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                    >
                      Company Name{' '}
                      <span className="normal-case font-normal text-[#666666]">(Optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      placeholder="Organization or business"
                      value={form.company}
                      onChange={handleChange}
                      className={inputBaseClass(false)}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                  >
                    Subject <span className="text-[#111111]" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    placeholder="How can we help you?"
                    value={form.subject}
                    onChange={handleChange}
                    className={inputBaseClass(Boolean(errors.subject))}
                  />
                  {errors.subject && (
                    <p id="error-subject" className="mt-1.5 text-xs font-medium text-[#111111]">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                  >
                    Message <span className="text-[#111111]" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Tell us about your project, goals, or inquiry..."
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputBaseClass(Boolean(errors.message))} resize-y`}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-xs font-medium text-[#111111]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Inline Status Notification */}
                {submitStatus && (
                  <div
                    role={submitStatus.type === 'error' ? 'alert' : 'status'}
                    className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                      submitStatus.type === 'success'
                        ? 'border-[#111111] bg-[#FAFAFA] text-[#111111]'
                        : 'border-[#111111] bg-[#F5F5F5] text-[#111111]'
                    }`}
                  >
                    {submitStatus.type === 'success' ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#111111] mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 shrink-0 text-[#111111] mt-0.5" />
                    )}
                    <span className="font-medium leading-relaxed">{submitStatus.message}</span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-5 border-t border-[#CCCCCC] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-xs text-[#666666]">
                    Fields marked with <span className="text-[#111111] font-semibold">*</span> are required.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#111111] px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-black disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Why Contact Acutix? */}
      <section className="py-20 sm:py-24 border-t border-[#B8B8B8] bg-[#FAFAFA]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#666666] mb-3">
              WHY ACUTIX
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
              Why Contact Acutix?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CONTACT_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_SMOOTH }}
                className="rounded-2xl border border-[#B8B8B8] bg-white p-6 transition-colors duration-200 hover:border-[#111111]"
              >
                <div className="mb-5 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-start">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={112}
                    height={112}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="text-base font-bold text-[#111111] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Office Location */}
      <section id="office-location" className="py-20 sm:py-24 border-t border-[#B8B8B8] bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#666666] mb-3">
                  OFFICE LOCATION
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] mb-4">
                  Visit Our Chennai Office
                </h2>
                <p className="text-base text-[#666666] leading-relaxed">
                  Meet our team in person to discuss enterprise software architecture, SaaS deployments, or academic collaborations.
                </p>
              </div>

              <div className="rounded-2xl border border-[#B8B8B8] bg-[#FAFAFA] p-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#B8B8B8] text-[#111111]">
                    <MapPin className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <address className="not-italic text-sm text-[#111111] leading-relaxed">
                    <span className="block font-bold mb-1">Acutix Soft LLP</span>
                    <span className="block text-[#666666]">No: 4/110, 4th Cross,</span>
                    <span className="block text-[#666666]">Kalathumettu Street, Kottivakkam,</span>
                    <span className="block text-[#666666]">Chennai 600041</span>
                  </address>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-black"
                  >
                    <span>Open in Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#999999] bg-white px-5 py-2.5 text-xs font-semibold text-[#111111] transition-colors duration-200 hover:border-[#111111] cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#A3A3A3] bg-[#F5F5F5] h-[340px] sm:h-[400px]">
                <iframe
                  title="Acutix Soft LLP Office Location Map"
                  src={GOOGLE_MAPS_EMBED_URL}
                  className="h-full w-full border-0 grayscale contrast-105"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default ContactSection;
