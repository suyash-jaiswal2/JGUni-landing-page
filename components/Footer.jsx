'use client';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from 'lucide-react';

const cols = [
  {
    title: 'Programs',
    links: ['B.Tech & M.Tech', 'MBBS & Medical', 'MBA & Management', 'LLB & LLM', 'B.Arch & Design', 'Sciences & Research'],
  },
  {
    title: 'Campus Life',
    links: ['Student Clubs', 'Sports Complex', 'Hostel & Housing', 'Cafeteria & Mess', 'Health Centre', 'Cultural Events'],
  },
  {
    title: 'Research',
    links: ['Research Labs', 'Publications', 'Patents', 'Innovation Hub', 'Startup Incubator', 'Industry Partners'],
  },
  {
    title: 'Admissions',
    links: ['Apply Online', 'Eligibility', 'Scholarships', 'Fee Structure', 'Entrance Exams', 'International Students'],
  },
];

const socials = [
  { icon: Phone, href: '#', label: 'Instagram' },
  { icon: Phone, href: '#', label: 'Twitter' },
  { icon: Phone, href: '#', label: 'LinkedIn' },
  { icon: Phone, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-950 dark:bg-black text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-6 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl gradient-text">JG University</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              A premier institution shaping innovators, researchers, and global leaders since 1993.
              Where curiosity becomes impact.
            </p>
            <div className="space-y-3 text-sm">
              <a href="tel:+919876543210" className="flex items-center gap-2.5 text-gray-400 hover:text-orange-400 transition-colors">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                +91-98765-43210
              </a>
              <a href="mailto:admissions@jguni.in" className="flex items-center gap-2.5 text-gray-400 hover:text-orange-400 transition-colors">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                admissions@jguni.in
              </a>
              <div className="flex items-start gap-2.5 text-gray-400">
                <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                Bahadurgarh, Haryana 124507, India
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-br hover:from-red-600 hover:to-amber-400 transition-all duration-300"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading font-semibold text-white mb-5 text-sm">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-14 p-6 rounded-2xl bg-gray-900 border border-gray-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <h4 className="font-heading font-semibold text-white mb-1">Stay Updated</h4>
              <p className="text-sm text-gray-400">Get the latest news on admissions, events & research.</p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 sm:w-64 px-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 text-sm text-white placeholder-gray-500 outline-none focus:border-orange-500 transition-colors"
              />
              <button className="px-5 py-2.5 rounded-xl gradient-bg text-white text-sm font-semibold hover:opacity-90 hover:scale-105 transition-all duration-300 flex items-center gap-1.5">
                Subscribe <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2025 JG University. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}