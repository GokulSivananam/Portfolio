import { Layers, Code2, BrainCircuit, CloudCog } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';
import { personal, highlights } from '../data/portfolio.js';

const iconMap = { Layers, Code2, BrainCircuit, CloudCog };

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 dark:bg-bg-secondary/40 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          title="About Me"
          subtitle="A passionate developer building the future one line at a time."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <Reveal delay={0.1}>
            <div className="space-y-4">
              {personal.about.split('\n\n').map((para, i) => (
                <p key={i} className="text-slate-400 dark:text-slate-400 leading-relaxed">
                  {para}
                </p>
              ))}
              <div className="pt-4">
                <a href="#contact" className="btn-primary">
                  Get in Touch
                </a>
              </div>
            </div>
          </Reveal>

          {/* Highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, i) => {
              const Icon = iconMap[item.icon] || Layers;
              return (
                <Reveal key={item.title} delay={0.15 + i * 0.1}>
                  <div className="glass-card gradient-border rounded-xl p-5 group hover:border-accent-purple/40 transition-colors h-full dark:bg-white/5 bg-white">
                    <div className="mb-3 inline-flex rounded-lg bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 p-3 group-hover:from-accent-purple/30 group-hover:to-accent-blue/30 transition-colors">
                      <Icon size={22} className="text-accent-purple" />
                    </div>
                    <h3 className="mb-1 text-sm font-semibold text-white dark:text-white text-slate-800">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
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
