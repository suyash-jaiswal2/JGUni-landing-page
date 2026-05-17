'use client';
import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Award, FlaskConical, Globe } from 'lucide-react';

const stats = [
  { icon: Users, value: 12000, suffix: '+', label: 'Students Enrolled', color: 'text-red-500' },
  { icon: Award, value: 94, suffix: '%', label: 'Placement Rate', color: 'text-orange-500' },
  { icon: FlaskConical, value: 120, suffix: '+', label: 'Research Labs', color: 'text-amber-500' },
  { icon: Globe, value: 40, suffix: '', label: 'Countries Represented', color: 'text-red-400' },
];

function Counter({ target, suffix, trigger }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(current);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [trigger, target]);

  return (
    <span>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="stats" ref={ref} className="py-16 bg-gray-50 dark:bg-gray-950 border-y border-gray-100 dark:border-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-white dark:bg-gray-900 shadow-sm border border-gray-100 dark:border-gray-800 hover:border-orange-200 dark:hover:border-orange-900 hover:shadow-md transition-all duration-300 group"
            >
              <div className={`mb-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800 group-hover:scale-110 transition-transform ${s.color}`}>
                <s.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold font-heading gradient-text mb-1">
                <Counter target={s.value} suffix={s.suffix} trigger={inView} />
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}