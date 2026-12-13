import {
  Database,
  Coffee,
  GraduationCap,
  Layers,
  Cloud,
  Server,
  Award,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';
import { certifications } from '../data/portfolio.js';

const iconMap = {
  Database,
  Coffee,
  GraduationCap,
  Layers,
  Cloud,
  Server,
  Award,
};

const issuerColors = {
  HackerRank: 'from-green-600/20 to-emerald-600/20 border-green-500/30 text-green-400',
  'Oracle Java Foundation': 'from-orange-600/20 to-red-600/20 border-orange-500/30 text-orange-400',
  Udemy: 'from-purple-600/20 to-violet-600/20 border-purple-500/30 text-purple-400',
  'Algo Tutor': 'from-blue-600/20 to-cyan-600/20 border-blue-500/30 text-blue-400',
  AWS: 'from-yellow-600/20 to-amber-600/20 border-yellow-500/30 text-yellow-400',
};

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative py-24 dark:bg-bg-secondary/40 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          title="Certifications"
          subtitle="Professional certifications and completed courses that strengthen my technical foundation."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => {
            const Icon = iconMap[cert.icon] || Award;
            const colorClass =
              issuerColors[cert.issuer] ||
              'from-accent-purple/20 to-accent-blue/20 border-accent-purple/30 text-accent-purple';

            return (
              <Reveal key={cert.title} delay={(i % 3) * 0.1}>
                <div
                  className={`group relative flex flex-col gap-4 overflow-hidden rounded-xl border bg-gradient-to-br dark:bg-transparent bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${colorClass}`}
                >
                  {/* Background shimmer */}
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br ${colorClass.split(' ').slice(0, 2).join(' ')} transition-opacity duration-300`}
                    style={{ opacity: 0 }}
                  />

                  <div className="relative flex items-start justify-between gap-3">
                    <div className={`flex-shrink-0 rounded-lg bg-gradient-to-br ${colorClass.split(' ').slice(0, 2).join(' ')} p-3`}>
                      <Icon size={22} className={colorClass.split(' ').at(-1)} />
                    </div>
                    <span className="mt-1 rounded-full bg-white/10 dark:bg-white/10 bg-black/5 px-2.5 py-1 text-[11px] font-bold text-slate-400">
                      {cert.year}
                    </span>
                  </div>

                  <div className="relative">
                    <h3 className="font-bold text-white dark:text-white text-slate-900 leading-snug">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>
                  </div>

                  {/* Decorative corner */}
                  <div
                    className={`absolute -right-4 -bottom-4 h-16 w-16 rounded-full bg-gradient-to-br ${colorClass.split(' ').slice(0, 2).join(' ')} opacity-30 blur-xl`}
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
