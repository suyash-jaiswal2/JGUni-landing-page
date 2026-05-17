'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle, Sparkles } from 'lucide-react';

const highlights = [
  "Ranked among India's Top 50 Universities",
  'NAAC A+ Accredited Institution',
  '300+ Industry & Research Collaborations',
  'State-of-the-art labs and smart classrooms',
  'Dedicated startup incubator & innovation hub',
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="about" ref={ref} className="section-pad max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-14 items-center">

        {/* Left: Visual */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-red-600 via-orange-500 to-amber-400 p-1">
            <div className="rounded-[22px] bg-gray-100 dark:bg-gray-900 overflow-hidden aspect-[4/3] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-8xl mb-4">🏛️</div>
                <p className="font-bold text-2xl gradient-text">Since 1993</p>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                  Three decades of academic excellence
                </p>
              </div>
            </div>
          </div>

          {/* Floating badge 1 */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-6 -right-6 glass rounded-2xl p-4 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-amber-500" />
              <div>
                <div className="font-bold text-sm gradient-text">NAAC A+</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Accredited</div>
              </div>
            </div>
          </motion.div>

          {/* Floating badge 2 */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -top-6 -left-6 glass rounded-2xl p-4 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl">🌍</div>
              <div>
                <div className="font-bold text-sm gradient-text">Global Campus</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">40 Countries</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">
            About Us
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
            A Legacy of{' '}
            <span className="gradient-text">Excellence</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
            Established in 1993, JG University has grown into a vibrant ecosystem of learning,
            research, and innovation. With campuses spanning 120 acres and world-class faculty,
            we nurture talent that shapes industries globally.
          </p>

          <ul className="space-y-3 mb-8">
            {highlights.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
              >
                <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="text-sm sm:text-base">{h}</span>
              </motion.li>
            ))}
          </ul>

          <a
            href="#programs"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full gradient-bg text-white font-semibold hover:opacity-90 hover:shadow-lg hover:shadow-orange-500/25 hover:scale-105 transition-all duration-300"
          >
            Explore Programs
          </a>
        </motion.div>
      </div>
    </section>
  );
}