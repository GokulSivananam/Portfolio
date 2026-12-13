import { Github, ExternalLink, Calendar } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';
import { projects, personal } from '../data/portfolio.js';

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-24 dark:bg-bg-secondary/40 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          title="Projects"
          subtitle="A selection of full-stack and machine learning applications I have built."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.15}>
              <article className="glass-card gradient-border group relative flex h-full flex-col overflow-hidden rounded-xl dark:bg-white/5 bg-white dark:border-white/10 border-slate-200 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-accent-purple/10">
                {/* Thumbnail */}
                <div
                  className={`relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br ${
                    project.color === 'purple'
                      ? 'from-accent-purple/25 via-bg-secondary to-accent-blue/15'
                      : 'from-accent-blue/25 via-bg-secondary to-accent-purple/15'
                  }`}
                >
                  <span className="text-5xl transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6">
                    {project.emoji}
                  </span>
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-bg/60 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-slate-300">
                    <Calendar size={11} />
                    {project.year}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-white dark:text-white text-slate-900 group-hover:text-accent-purple transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-accent-purple/20 bg-accent-purple/10 px-2 py-0.5 text-[11px] font-medium text-accent-purple"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-3">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-outline !px-3.5 !py-2 text-xs"
                      >
                        <Github size={14} />
                        GitHub
                      </a>
                    ) : (
                      <span
                        className="btn-outline !px-3.5 !py-2 text-xs opacity-40 cursor-not-allowed select-none"
                        title="GitHub repository not configured yet"
                      >
                        <Github size={14} />
                        GitHub
                      </span>
                    )}
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary !px-3.5 !py-2 text-xs"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    ) : (
                      <span
                        className="btn-primary !px-3.5 !py-2 text-xs opacity-40 cursor-not-allowed select-none"
                        title="Live demo not configured yet"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {personal.github ? (
          <Reveal className="mt-12 text-center">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <Github size={16} />
              See more on GitHub
            </a>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
