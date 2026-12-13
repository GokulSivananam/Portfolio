import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personal } from '../data/portfolio.js';

const codeLines = [
  { text: 'const developer = {', cls: 'text-slate-300' },
  { text: "  name: 'Gokul S',", cls: 'text-emerald-400' },
  { text: "  role: 'Full Stack Developer',", cls: 'text-sky-400' },
  { text: "  stack: ['React', 'Node', 'MongoDB'],", cls: 'text-yellow-300' },
  { text: '  learning: true,', cls: 'text-purple-400' },
  { text: '};', cls: 'text-slate-300' },
];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent-purple/20 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-accent-blue/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-purple/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#8B5CF6 1px, transparent 1px), linear-gradient(90deg, #8B5CF6 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 lg:grid-cols-2 gap-12 px-5 py-16 items-center w-full">
        {/* Left: text */}
        <div>
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {personal.availability}
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.15)}
            className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight"
          >
            <span className="gradient-text">Hi, I&apos;m </span>
            <span className="gradient-text">Gokul S</span>
          </motion.h1>

          <motion.p {...fadeUp(0.3)} className="mt-4 text-lg font-semibold text-accent-blue">
            {personal.role}
          </motion.p>

          <motion.p {...fadeUp(0.45)} className="mt-4 max-w-lg text-slate-400">
            {personal.tagline}
          </motion.p>

          <motion.p {...fadeUp(0.5)} className="mt-3 flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={14} /> {personal.location}
          </motion.p>

          <motion.div {...fadeUp(0.6)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View My Projects
              <ArrowRight size={16} />
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.75)} className="mt-8 flex items-center gap-3">
            {personal.github ? (
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-lg p-3 text-slate-300 hover:text-accent-purple hover:scale-110 transition-all"
                aria-label="GitHub profile"
              >
                <Github size={20} />
              </a>
            ) : (
              <span
                className="glass-card rounded-lg p-3 text-slate-500 cursor-not-allowed"
                title="GitHub URL not configured"
                aria-label="GitHub link not configured"
              >
                <Github size={20} />
              </span>
            )}
            {personal.linkedin ? (
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-lg p-3 text-slate-300 hover:text-accent-blue hover:scale-110 transition-all"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={20} />
              </a>
            ) : (
              <span
                className="glass-card rounded-lg p-3 text-slate-500 cursor-not-allowed"
                title="LinkedIn URL not configured"
                aria-label="LinkedIn link not configured"
              >
                <Linkedin size={20} />
              </span>
            )}
            <a
              href={`mailto:${personal.email}`}
              className="glass-card rounded-lg p-3 text-slate-300 hover:text-accent-purple hover:scale-110 transition-all"
              aria-label="Send email"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </div>

        {/* Right: code visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
          className="relative hidden lg:flex justify-center"
        >
          <div className="animate-float relative w-full max-w-md">
            {/* Glow */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent-purple/30 to-accent-blue/30 blur-2xl" />

            <div className="gradient-border relative rounded-2xl bg-bg-secondary/90 backdrop-blur-xl shadow-2xl overflow-hidden">
              {/* Window chrome */}
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-green-500/80" />
                <span className="ml-3 font-mono text-xs text-slate-500">
                  developer.js
                </span>
              </div>

              <div className="p-6 font-mono text-sm leading-7">
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.25 }}
                    className={line.cls}
                  >
                    {line.text}
                  </motion.div>
                ))}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ delay: 2.5, duration: 1, repeat: Infinity, repeatDelay: 0.4 }}
                  className="mt-1 inline-block h-5 w-2.5 bg-accent-purple align-middle"
                />
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-4 top-8 glass-card rounded-lg px-3 py-2 text-xs font-semibold text-accent-blue"
            >
              MERN Stack
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -left-4 bottom-10 glass-card rounded-lg px-3 py-2 text-xs font-semibold text-accent-purple"
            >
              Java & Cloud
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
