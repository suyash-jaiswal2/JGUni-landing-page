'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Cpu, Stethoscope, Rocket, Building2, Atom, Palette, Scale, Sprout } from 'lucide-react';

const ambitions = [
  {
    icon: Cpu,
    title: 'Build AI Systems',
    desc: 'Engineer intelligent solutions through Computer Science, AI & Data Science programs.',
    tag: 'Engineering',
    gradient: 'from-red-500/10 to-orange-500/10',
    border: 'hover:border-red-400 dark:hover:border-red-600',
    iconColor: 'text-red-500',
    iconBg: 'bg-red-50 dark:bg-red-950/50',
  },
  {
    icon: Stethoscope,
    title: 'Become a Doctor',
    desc: 'Pursue MBBS, BDS, Pharmacy & allied health sciences with cutting-edge clinical training.',
    tag: 'Medical',
    gradient: 'from-orange-500/10 to-amber-500/10',
    border: 'hover:border-orange-400 dark:hover:border-orange-600',
    iconColor: 'text-orange-500',
    iconBg: 'bg-orange-50 dark:bg-orange-950/50',
  },
  {
    icon: Rocket,
    title: 'Launch Startups',
    desc: 'Join our incubator, learn from serial entrepreneurs, and build your first venture on campus.',
    tag: 'Management',
    gradient: 'from-amber-500/10 to-yellow-500/10',
    border: 'hover:border-amber-400 dark:hover:border-amber-600',
    iconColor: 'text-amber-500',
    iconBg: 'bg-amber-50 dark:bg-amber-950/50',
  },
  {
    icon: Building2,
    title: 'Design Smart Cities',
    desc: 'Study Architecture, Civil Engineering, and Urban Planning for sustainable futures.',
    tag: 'Architecture',
    gradient: 'from-red-500/10 to-pink-500/10',
    border: 'hover:border-red-400 dark:hover:border-red-600',
    iconColor: 'text-red-400',
    iconBg: 'bg-red-50 dark:bg-red-950/50',
  },
  {
    icon: Atom,
    title: 'Explore Deep Science',
    desc: 'Physics, Chemistry, Biotech — push the frontiers of human knowledge through pure research.',
    tag: 'Sciences',
    gradient: 'from-orange-500/10 to-red-500/10',
    border: 'hover:border-orange-400 dark:hover:border-orange-600',
    iconColor: 'text-orange-400',
    iconBg: 'bg-orange-50 dark:bg-orange-950/50',
  },
  {
    icon: Scale,
    title: 'Pursue Justice',
    desc: 'Our School of Law offers integrated LLB, LLM programs with moot court facilities.',
    tag: 'Law',
    gradient: 'from-amber-500/10 to-orange-500/10',
    border: 'hover:border-amber-400 dark:hover:border-amber-600',
    iconColor: 'text-amber-400',
    iconBg: 'bg-amber-50 dark:bg-amber-950/50',
  },
  {
    icon: Palette,
    title: 'Create & Design',
    desc: 'Visual Communication, Fine Arts, and Design Thinking for creative visionaries.',
    tag: 'Arts & Design',
    gradient: 'from-red-500/10 to-amber-500/10',
    border: 'hover:border-red-400 dark:hover:border-red-600',
    iconColor: 'text-red-500',
    iconBg: 'bg-red-50 dark:bg-red-950/50',
  },
  {
    icon: Sprout,
    title: 'Sustain the Planet',
    desc: 'Environmental Science, Agri-Tech, and Sustainability programs for a greener tomorrow.',
    tag: 'Environment',
    gradient: 'from-orange-500/10 to-amber-500/10',
    border: 'hover:border-orange-400 dark:hover:border-orange-600',
    iconColor: 'text-orange-500',
    iconBg: 'bg-orange-50 dark:bg-orange-950/50',
  },
];

export default function ExploreAmbition() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="programs" ref={ref} className="section-pad bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">
            Programs
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold font-heading mb-4">
            Explore by{' '}
            <span className="gradient-text">Ambition</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-lg">
            Don't just pick a subject — choose who you want to become.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ambitions.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`group relative p-6 rounded-2xl bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 ${a.border} hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden`}
            >
              {/* Gradient bg on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${a.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-xl ${a.iconBg} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <a.icon className={`w-6 h-6 ${a.iconColor}`} />
                </div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2">
                  {a.tag}
                </span>
                <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-white mb-2 group-hover:gradient-text transition-all">
                  {a.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {a.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}