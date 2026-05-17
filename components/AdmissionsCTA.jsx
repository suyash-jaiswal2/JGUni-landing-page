'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, CalendarCheck } from 'lucide-react';

export default function AdmissionsCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="admissions" ref={ref} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden gradient-bg p-12 sm:p-16 text-center shadow-2xl shadow-orange-500/20"
        >
          {/* Background dot pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          {/* Glow blob */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-white/20 rounded-full blur-3xl" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium mb-6 border border-white/30"
            >
              <CalendarCheck className="w-4 h-4" />
              Applications Close: March 31, 2025
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            >
              Begin Your
              <br />
              Journey Today
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-white/80 text-lg max-w-xl mx-auto mb-10"
            >
              Join 12,000+ students who chose to transform their potential into purpose.
              Admissions for 2025–26 are open now.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="#"
                className="group flex items-center gap-2 px-8 py-4 rounded-full bg-white text-orange-600 font-bold text-base hover:bg-white/90 hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Apply Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#"
                className="flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white/50 text-white font-semibold text-base hover:bg-white/10 hover:border-white transition-all duration-300"
              >
                Download Brochure
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}