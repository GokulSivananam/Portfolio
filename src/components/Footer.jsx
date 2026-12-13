import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personal, navLinks } from '../data/portfolio.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 dark:border-white/10 border-slate-200 bg-bg-secondary/50 dark:bg-bg-secondary/50 bg-slate-100">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <a href="#home" className="font-mono text-lg font-bold gradient-text">
              &lt;Gokul S /&gt;
            </a>
            <p className="mt-3 text-sm text-slate-400">
              {personal.role.split('|')[0].trim()}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Building modern web experiences with the MERN stack.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-slate-400 hover:text-accent-purple transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
              Connect
            </h4>
            <div className="flex gap-3">
              {personal.github ? (
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card rounded-lg p-2.5 text-slate-400 hover:text-accent-purple transition-colors dark:bg-white/5 bg-white/80"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
              ) : (
                <span
                  className="glass-card rounded-lg p-2.5 text-slate-600 dark:bg-white/5 bg-white/80 cursor-not-allowed"
                  title="Not configured"
                  aria-label="GitHub link not configured"
                >
                  <Github size={18} />
                </span>
              )}
              {personal.linkedin ? (
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card rounded-lg p-2.5 text-slate-400 hover:text-accent-blue transition-colors dark:bg-white/5 bg-white/80"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              ) : (
                <span
                  className="glass-card rounded-lg p-2.5 text-slate-600 dark:bg-white/5 bg-white/80 cursor-not-allowed"
                  title="Not configured"
                  aria-label="LinkedIn link not configured"
                >
                  <Linkedin size={18} />
                </span>
              )}
              <a
                href={`mailto:${personal.email}`}
                className="glass-card rounded-lg p-2.5 text-slate-400 hover:text-accent-purple transition-colors dark:bg-white/5 bg-white/80"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
            <a
              href={`mailto:${personal.email}`}
              className="mt-4 block text-xs text-slate-500 hover:text-slate-300 transition-colors break-all"
            >
              {personal.email}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/5 pt-6 text-center">
          <p className="flex items-center justify-center gap-1.5 text-sm text-slate-500">
            © {year} Gokul S. Made with
            <Heart size={13} className="text-accent-purple fill-accent-purple" />
            using React &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
