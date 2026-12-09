'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

const reasons = [
  {
    title: 'Secure Architecture',
    image: '/images/why-choose/secure-architecture.jpg',
    desc: 'Enterprise-grade security built into every layer of your application.'
  },
  {
    title: 'Agile Development',
    image: '/images/why-choose/agile-development.jpg',
    desc: 'Iterative approach ensuring flexibility and rapid delivery of features.'
  },
  {
    title: 'Scalable Solutions',
    image: '/images/why-choose/scalable-solutions.jpg',
    desc: 'Cloud-native architectures that grow effortlessly with your business.'
  },
  {
    title: 'Dedicated Support',
    image: '/images/why-choose/dedicated-support.jpg',
    desc: '24/7 technical support and maintenance to keep your systems running.'
  },
  {
    title: 'Experienced Engineers',
    image: '/images/why-choose/experienced-engineers.jpg',
    desc: 'Top-tier talent with years of experience across multiple tech stacks.'
  },
  {
    title: 'Fast Delivery',
    image: '/images/why-choose/fast-delivery.jpg',
    desc: 'Optimized workflows to ensure on-time delivery without compromising quality.'
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white relative border-t border-slate-200/80 z-10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-blue-500/5 blur-[100px] pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 uppercase tracking-tight">Why Choose Us</h2>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">We don&apos;t just write code; we build digital assets that drive revenue and create lasting impact.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 bg-slate-50 border border-slate-200/80 rounded-3xl hover:border-cyan-300 hover:bg-white hover:shadow-lg transition-all duration-300 group shadow-sm flex flex-col"
            >
              <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-6 border border-slate-800/30 bg-slate-950">
                <Image
                  src={reason.image}
                  alt={reason.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0E7490] transition-colors">{reason.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm font-medium">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
