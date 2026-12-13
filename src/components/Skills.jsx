import {
  FaJava, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
  FaPython, FaDocker, FaLinux, FaGitAlt, FaAws,
  FaDatabase, FaServer,
} from 'react-icons/fa';
import {
  SiMongodb, SiMysql, SiExpress, SiNestjs, SiVercel, SiNetlify,
} from 'react-icons/si';
import { Terminal, Monitor, Server, Database, Cloud, Wrench, BarChart3, Layers, Palette } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';
import { skills } from '../data/portfolio.js';

const techIconMap = {
  Java: { icon: FaJava, color: '#E76F00' },
  'HTML5': { icon: FaHtml5, color: '#E34F26' },
  'CSS3': { icon: FaCss3Alt, color: '#1572B6' },
  JavaScript: { icon: FaJs, color: '#F7DF1E' },
  'React.js': { icon: FaReact, color: '#61DAFB' },
  'Node.js': { icon: FaNodeJs, color: '#339933' },
  'Express.js': { icon: SiExpress, color: '#888' },
  NestJS: { icon: SiNestjs, color: '#E0234E' },
  MongoDB: { icon: SiMongodb, color: '#47A248' },
  MySQL: { icon: SiMysql, color: '#4479A1' },
  Mongoose: { icon: SiMongodb, color: '#880000' },
  AWS: { icon: FaAws, color: '#FF9900' },
  Vercel: { icon: SiVercel, color: '#fff' },
  Netlify: { icon: SiNetlify, color: '#00C7B7' },
  Docker: { icon: FaDocker, color: '#2496ED' },
  Linux: { icon: FaLinux, color: '#FCC624' },
  Git: { icon: FaGitAlt, color: '#F05032' },
  'Power BI': { icon: BarChart3, color: '#F2C811', lucide: true },
  Canva: { icon: Palette, color: '#00C4CC', lucide: true },
};

const categoryIconMap = {
  Programming: Terminal,
  Frontend: Monitor,
  Backend: Server,
  Database: Database,
  'Cloud & DevOps': Cloud,
  Tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          title="Technical Skills"
          subtitle="Technologies and tools I work with to build modern applications."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, gi) => {
            const CatIcon = categoryIconMap[group.category] || Server;
            return (
              <Reveal key={group.category} delay={gi * 0.1}>
                <div className="glass-card gradient-border rounded-xl p-6 h-full dark:bg-white/5 bg-white dark:border-white/10 border-slate-200 hover:border-accent-purple/40 transition-colors">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="rounded-lg bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 p-2.5">
                      <CatIcon size={18} className="text-accent-purple" />
                    </span>
                    <h3 className="font-semibold text-sm uppercase tracking-widest text-slate-200 dark:text-slate-200">
                      {group.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const tech = techIconMap[skill.name];
                      const TechIcon = tech?.icon;
                      return (
                        <span
                          key={skill.name}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 dark:bg-white/5 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-300 dark:text-slate-300 hover:border-accent-purple/40 hover:text-accent-purple transition-colors"
                        >
                          {TechIcon && (
                            <TechIcon
                              size={14}
                              {...(tech.lucide
                                ? { color: tech.color, strokeWidth: 2 }
                                : { style: { color: tech.color } })}
                            />
                          )}
                          {skill.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
