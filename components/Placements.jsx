'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, Briefcase, Star } from 'lucide-react';

const companies = [
  'Google', 'Amazon', 'Microsoft', 'Infosys', 'TCS', 'Wipro',
  'Deloitte', 'Accenture', 'IBM', 'HCL', 'Capgemini', 'Adobe',
  'Zomato', 'Swiggy', 'PhonePe', 'Razorpay',
];

const packageStats = [
  { label: 'Highest Package', value: '₹52 LPA', icon: Star, color: 'text-amber-500' },
  { label: 'Average Package', value: '₹8.5 LPA', icon: TrendingUp, color: 'text-orange-500' },
  { label: 'Students Placed', value: '3,200+', icon: Briefcase, color: 'text-red-500' },
];

export default function Placements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="placements" ref={ref} className="section-pad max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-14"
      >
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">
          Placements
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold font-heading mb-4">
          <span className="gradient-text">94%</span> Placement Rate
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-lg">
          Our students are hired by the world's most respected companies before they even graduate.
        </p>
      </motion.div>

      {/* Package stats */}
      <div className="grid sm:grid-cols-3 gap-5 mb-14">
        {packageStats.map((p, i) => (
          <motion.div
            key={p.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: i * 0.12 }}
            className="p-7 rounded-2xl border-2 border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 text-center hover:border-orange-300 dark:hover:border-orange-800 transition-all duration-300 hover:shadow-lg"
          >
            <p.icon className={`w-8 h-8 mx-auto mb-3 ${p.color}`} />
            <div className="text-3xl font-bold font-heading gradient-text mb-1">{p.value}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{p.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Recruiter wall */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3 }}
      >
        <p className="text-center text-sm text-gray-400 dark:text-gray-500 uppercase tracking-widest font-semibold mb-7">
          Top Recruiters
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {companies.map((c, i) => (
            <motion.span
              key={c}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.35 + i * 0.04 }}
              className="px-5 py-2.5 rounded-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-orange-400 dark:hover:border-orange-600 hover:text-orange-500 dark:hover:text-orange-400 hover:shadow-md transition-all duration-200 cursor-default"
            >
              {c}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}