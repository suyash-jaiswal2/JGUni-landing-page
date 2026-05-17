'use client';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, ChevronDown } from 'lucide-react';

const stats = [
  { value: '12,000+', label: 'Students' },
  { value: '94%', label: 'Placement Rate' },
  { value: '120+', label: 'Research Labs' },
  { value: '40', label: 'Countries' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-black">

      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-48 -right-48 w-[500px] h-[500px] rounded-full bg-red-500/15 dark:bg-red-500/10 blur-[100px] animate-float" />
        <div className="absolute -bottom-48 -left-48 w-[500px] h-[500px] rounded-full bg-amber-400/15 dark:bg-amber-400/10 blur-[100px] animate-float-delay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-orange-500/8 blur-[120px]" />
      </div>

      {/* Dot grid pattern */}
      <div
        className="absolute inset-0 opacity-30 dark:opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, #d1d5db 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-20">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          Admissions Open 2025–26
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
        >
          Where{' '}
          <span className="gradient-text">Curiosity</span>
          <br />
          Becomes{' '}
          <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-red-600 dark:from-yellow-400 dark:via-orange-400 dark:to-red-500 bg-clip-text text-transparent">
            Impact
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          A premier institution forging tomorrow&apos;s innovators, researchers, and global leaders.
          Experience education that transforms ambition into achievement.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#admissions"
            className="group flex items-center gap-2 px-8 py-4 rounded-full gradient-bg text-white font-semibold text-base hover:opacity-90 hover:shadow-xl hover:shadow-orange-500/25 hover:scale-105 transition-all duration-300"
          >
            Apply Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#about"
            className="group flex items-center gap-2 px-8 py-4 rounded-full border-2 border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 font-semibold text-base hover:border-orange-400 dark:hover:border-orange-500 hover:text-orange-500 dark:hover:text-orange-400 transition-all duration-300"
          >
            <PlayCircle className="w-4 h-4" />
            Campus Tour
          </a>
        </motion.div>

        {/* Floating stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.55 + i * 0.08 }}
              className="glass rounded-2xl p-4 shadow-lg shadow-black/5"
            >
              <div className="text-2xl sm:text-3xl font-bold gradient-text">
                {s.value}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 dark:text-gray-600 animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.a>
    </section>
  );
}