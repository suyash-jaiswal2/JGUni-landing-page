'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FileText, Lightbulb, Handshake, IndianRupee, TrendingUp } from 'lucide-react';

const researchStats = [
  { icon: FileText, value: '2,400+', label: 'Publications' },
  { icon: Lightbulb, value: '180+', label: 'Patents Filed' },
  { icon: Handshake, value: '300+', label: 'Collaborations' },
  { icon: IndianRupee, value: '₹85Cr+', label: 'Research Funding' },
];

const areas = [
  { title: 'Artificial Intelligence & ML', desc: 'Deep learning, computer vision, NLP and autonomous systems research.', emoji: '🤖' },
  { title: 'Biotechnology & Genomics', desc: 'CRISPR, gene therapy and drug discovery labs with DST funding.', emoji: '🧬' },
  { title: 'Renewable Energy', desc: 'Solar, wind, and hydrogen fuel cells for sustainable power solutions.', emoji: '⚡' },
  { title: 'Space & Astrophysics', desc: 'Collaboration with ISRO on satellite imaging and space debris research.', emoji: '🚀' },
  { title: 'Smart Materials', desc: 'Nano-composites and meta-materials for next-gen industrial use.', emoji: '🔬' },
  { title: 'Climate & Environment', desc: 'Carbon capture, pollution modeling, and urban climate resilience.', emoji: '🌱' },
];

export default function Research() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="research" ref={ref} className="section-pad max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">
          Research & Innovation
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold font-heading mb-4">
          Pushing the{' '}
          <span className="gradient-text">Frontiers</span>
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-lg">
          Our researchers are solving the world's most pressing challenges.
        </p>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
        {researchStats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="text-center p-6 rounded-2xl bg-gradient-to-br from-red-50 to-amber-50 dark:from-red-950/30 dark:to-amber-950/30 border border-red-100 dark:border-red-900/40"
          >
            <s.icon className="w-7 h-7 text-orange-500 mx-auto mb-2" />
            <div className="text-2xl font-bold font-heading gradient-text">{s.value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Research areas grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {areas.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
            className="group flex gap-4 p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-orange-300 dark:hover:border-orange-800 hover:shadow-lg transition-all duration-300"
          >
            <div className="text-3xl flex-shrink-0">{a.emoji}</div>
            <div>
              <h3 className="font-heading font-semibold text-base text-gray-900 dark:text-white mb-1 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors">
                {a.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{a.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}