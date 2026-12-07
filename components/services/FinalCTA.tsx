'use client';
import { motion } from 'framer-motion';

export default function FinalCTA() {
  return (
    <section className="relative py-24 bg-white overflow-hidden border-t border-slate-200/80 z-10">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        
        {/* Banner box */}
        <div className="relative rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-700 to-indigo-900 p-10 md:p-20 text-center text-white shadow-2xl shadow-blue-900/20 overflow-hidden">
          
          {/* Decorative radial gradients */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-blue-500/10 to-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-[80px] pointer-events-none" style={{ animationDelay: '2s' }} />

          <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15] uppercase">
                Ready to Build Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200">Digital Product?</span>
              </h2>
              <p className="text-lg text-blue-100 max-w-xl mx-auto leading-relaxed font-medium">
                Let&apos;s discuss your ideas and transform them into scalable, enterprise-grade solutions that drive growth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-4 bg-white text-blue-700 rounded-xl font-bold shadow-lg shadow-black/10 hover:bg-blue-50 transition-all cursor-pointer"
                >
                  Get Free Consultation
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-4 bg-white/10 text-white backdrop-blur-md border border-white/20 rounded-xl font-bold hover:bg-white/20 transition-all cursor-pointer"
                >
                  Contact Us
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
