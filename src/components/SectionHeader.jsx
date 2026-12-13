import Reveal from './Reveal.jsx';

export default function SectionHeader({ title, subtitle }) {
  return (
    <Reveal className="mb-12">
      <h2 className="section-title dark:text-white">
        {title}
      </h2>
      <div className="mt-4 mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue" />
      {subtitle && (
        <p className="mt-4 text-center text-slate-400 dark:text-slate-400 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
