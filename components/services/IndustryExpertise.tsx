'use client';
import { motion } from 'framer-motion';
import { Stethoscope, GraduationCap, Building2, ShoppingBag, Factory, Truck, Home, Landmark } from 'lucide-react';

const industries = [
  { name: 'Healthcare', icon: Stethoscope, color: 'group-hover:text-blue-600' },
  { name: 'Education', icon: GraduationCap, color: 'group-hover:text-amber-600' },
  { name: 'Finance', icon: Building2, color: 'group-hover:text-emerald-600' },
  { name: 'Retail', icon: ShoppingBag, color: 'group-hover:text-rose-600' },
  { name: 'Manufacturing', icon: Factory, color: 'group-hover:text-orange-600' },
  { name: 'Logistics', icon: Truck, color: 'group-hover:text-sky-600' },
  { name: 'Real Estate', icon: Home, color: 'group-hover:text-purple-600' },
  { name: 'Government', icon: Landmark, color: 'group-hover:text-slate-700' }
];

export default function IndustryExpertise() {
  return (
    <section className="py-24 bg-white relative overflow-hidden border-t border-slate-200/80 z-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 uppercase tracking-tight">Industry Expertise</h2>
          <p className="text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">We provide specialized digital solutions tailored to the unique challenges of your industry.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {industries.map((ind, i) => (
            <motion.div 
              key={ind.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-6 md:p-8 bg-slate-50 border border-slate-200/80 rounded-3xl flex flex-col items-center justify-center gap-4 hover:bg-white hover:border-blue-200 transition-all group cursor-pointer shadow-sm hover:shadow-md"
            >
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center border border-slate-200 transition-all duration-300 shadow-2xs group-hover:border-slate-300">
                <ind.icon className={`w-8 h-8 text-slate-400 transition-colors duration-300 ${ind.color}`} />
              </div>
              <h4 className="text-slate-700 font-bold text-center group-hover:text-blue-600 transition-colors">{ind.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
