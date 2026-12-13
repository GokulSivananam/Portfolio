import { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';
import { personal } from '../data/portfolio.js';

const FIELD_DEFAULTS = { name: '', email: '', subject: '', message: '' };

function validate(fields) {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Name is required.';
  if (!fields.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!fields.subject.trim()) errors.subject = 'Subject is required.';
  if (!fields.message.trim()) errors.message = 'Message is required.';
  else if (fields.message.trim().length < 10)
    errors.message = 'Message must be at least 10 characters.';
  return errors;
}

export default function Contact() {
  const [fields, setFields] = useState(FIELD_DEFAULTS);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | 'info'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // No backend is wired — open mailto as a transparent alternative.
    setStatus('info');
  };

  const handleMailto = () => {
    const subject = encodeURIComponent(fields.subject || 'Portfolio enquiry');
    const body = encodeURIComponent(
      `Hi Gokul,\n\nMy name is ${fields.name}.\n\n${fields.message}\n\nRegards,\n${fields.name}\n${fields.email}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  const inputCls = (field) =>
    `w-full rounded-lg border bg-white/5 dark:bg-white/5 bg-slate-50 px-4 py-3 text-sm text-slate-200 dark:text-slate-200 text-slate-800 placeholder-slate-500 outline-none transition-colors focus:ring-2 focus:ring-accent-purple/50 ${
      errors[field]
        ? 'border-red-500/60'
        : 'border-white/10 dark:border-white/10 border-slate-200 focus:border-accent-purple/50'
    }`;

  return (
    <section id="contact" className="relative py-24">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-accent-purple/10 blur-3xl" />
        <div className="absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-accent-blue/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeader
          title="Get In Touch"
          subtitle="Have an opportunity or project in mind? I'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info panel */}
          <Reveal delay={0.1} className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white dark:text-white text-slate-900 mb-1">
                Let&apos;s connect
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                I&apos;m currently open to internships, part-time roles and full-time opportunities. Feel free to reach out.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${personal.email}`}
                className="glass-card flex items-center gap-4 rounded-xl p-4 hover:border-accent-purple/40 transition-colors group dark:bg-white/5 bg-white dark:border-white/10 border-slate-200"
              >
                <span className="rounded-lg bg-accent-purple/10 p-2.5 group-hover:bg-accent-purple/20 transition-colors">
                  <Mail size={18} className="text-accent-purple" />
                </span>
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="text-sm font-medium text-slate-200 dark:text-slate-200 text-slate-700 break-all">
                    {personal.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${personal.phone}`}
                className="glass-card flex items-center gap-4 rounded-xl p-4 hover:border-accent-blue/40 transition-colors group dark:bg-white/5 bg-white dark:border-white/10 border-slate-200"
              >
                <span className="rounded-lg bg-accent-blue/10 p-2.5 group-hover:bg-accent-blue/20 transition-colors">
                  <Phone size={18} className="text-accent-blue" />
                </span>
                <div>
                  <p className="text-xs text-slate-500">Phone</p>
                  <p className="text-sm font-medium text-slate-200 dark:text-slate-200 text-slate-700">
                    {personal.phone}
                  </p>
                </div>
              </a>
            </div>

            <div className="flex gap-3 pt-2">
              {personal.github ? (
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card rounded-lg p-3 text-slate-300 hover:text-accent-purple hover:scale-110 transition-all dark:bg-white/5 bg-white dark:border-white/10 border-slate-200"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
              ) : (
                <span
                  className="glass-card rounded-lg p-3 text-slate-600 cursor-not-allowed dark:bg-white/5 bg-white dark:border-white/10 border-slate-200"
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
                  className="glass-card rounded-lg p-3 text-slate-300 hover:text-accent-blue hover:scale-110 transition-all dark:bg-white/5 bg-white dark:border-white/10 border-slate-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              ) : (
                <span
                  className="glass-card rounded-lg p-3 text-slate-600 cursor-not-allowed dark:bg-white/5 bg-white dark:border-white/10 border-slate-200"
                  title="LinkedIn URL not configured"
                  aria-label="LinkedIn link not configured"
                >
                  <Linkedin size={20} />
                </span>
              )}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.2} className="lg:col-span-3">
            <div className="glass-card gradient-border rounded-2xl p-7 dark:bg-white/5 bg-white dark:border-white/10 border-slate-200">
              {status === 'info' ? (
                <div className="flex flex-col items-center gap-5 py-6 text-center">
                  <CheckCircle2 size={48} className="text-emerald-400" />
                  <div>
                    <h4 className="text-lg font-bold text-white dark:text-white text-slate-900">
                      Your message is ready
                    </h4>
                    <p className="mt-2 text-sm text-slate-400 max-w-sm mx-auto">
                      This form has no backend connected yet. Click the button below to send your message directly via your email client.
                    </p>
                  </div>
                  <button onClick={handleMailto} className="btn-primary">
                    <Mail size={16} />
                    Open Email Client
                  </button>
                  <button
                    onClick={() => {
                      setFields(FIELD_DEFAULTS);
                      setStatus(null);
                    }}
                    className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    ← Edit message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400" htmlFor="name">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={fields.name}
                        onChange={handleChange}
                        className={inputCls('name')}
                        aria-describedby={errors.name ? 'name-err' : undefined}
                      />
                      {errors.name && (
                        <p id="name-err" className="mt-1 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle size={12} /> {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-400" htmlFor="email">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={fields.email}
                        onChange={handleChange}
                        className={inputCls('email')}
                        aria-describedby={errors.email ? 'email-err' : undefined}
                      />
                      {errors.email && (
                        <p id="email-err" className="mt-1 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle size={12} /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="mb-1.5 block text-xs font-medium text-slate-400" htmlFor="subject">
                      Subject <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="What is this about?"
                      value={fields.subject}
                      onChange={handleChange}
                      className={inputCls('subject')}
                      aria-describedby={errors.subject ? 'subject-err' : undefined}
                    />
                    {errors.subject && (
                      <p id="subject-err" className="mt-1 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle size={12} /> {errors.subject}
                      </p>
                    )}
                  </div>

                  <div className="mt-4">
                    <label className="mb-1.5 block text-xs font-medium text-slate-400" htmlFor="message">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project, opportunity or question..."
                      value={fields.message}
                      onChange={handleChange}
                      className={`${inputCls('message')} resize-none`}
                      aria-describedby={errors.message ? 'message-err' : undefined}
                    />
                    {errors.message && (
                      <p id="message-err" className="mt-1 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle size={12} /> {errors.message}
                      </p>
                    )}
                  </div>

                  <button type="submit" className="btn-primary mt-6 w-full justify-center">
                    <Send size={16} />
                    Send Message
                  </button>

                  <p className="mt-3 text-center text-xs text-slate-600">
                    No backend is connected. Submitting will prepare a mailto link.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
