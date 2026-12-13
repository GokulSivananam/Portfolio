import { GraduationCap, School, BookOpen } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';
import { education } from '../data/portfolio.js';

const levelIcons = [GraduationCap, School, BookOpen];

export default function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeader
          title="Education"
          subtitle="My academic journey from school to engineering."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-purple via-accent-blue to-transparent sm:-translate-x-1/2" />

          <div className="space-y-10">
            {education.map((item, i) => {
              const Icon = levelIcons[i] || BookOpen;
              const isEven = i % 2 === 0;
              return (
                <Reveal key={item.degree} delay={i * 0.15}>
                  <div
                    className={`relative flex items-start gap-6 sm:items-center ${
                      i === 0 ? 'flex-row' : ''
                    }`}
                  >
                    {/* Node */}
                    <span className="absolute left-5 sm:left-1/2 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-accent-purple/40 bg-bg-secondary dark:bg-bg-secondary bg-white shadow-lg shadow-accent-purple/20">
                      <Icon size={17} className="text-accent-purple" />
                    </span>

                    {/* Card */}
                    <div
                      className={`ml-14 sm:ml-0 sm:w-1/2 ${
                        isEven
                          ? 'sm:pr-14 sm:text-right'
                          : 'sm:pl-14 sm:ml-auto'
                      }`}
                    >
                      <div className="glass-card gradient-border rounded-xl p-5 dark:bg-white/5 bg-white dark:border-white/10 border-slate-200 hover:border-accent-blue/40 transition-colors">
                        <span className="text-xs font-semibold text-accent-blue">
                          {item.period}
                        </span>
                        <h3 className="mt-1.5 font-bold text-white dark:text-white text-slate-900">
                          {item.degree}
                        </h3>
                        <p className="mt-1 text-sm text-slate-400">
                          {item.institution}
                        </p>
                        <p className="mt-2 inline-block rounded-md bg-accent-purple/10 border border-accent-purple/20 px-2.5 py-1 text-xs font-semibold text-accent-purple">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
