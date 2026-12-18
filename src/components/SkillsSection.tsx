import { motion } from 'framer-motion';
import { Code2, Database, Layers, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/resumeData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillCategory['iconName'], React.ComponentType<{ className?: string }>> = {
  Code2,
  Layout,
  Server,
  Database,
  Layers,
  Wrench,
};

const ACCENT_MAP: Record<SkillCategory['id'], string> = {
  languages: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  frontend: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  backend: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  databases: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  frameworks: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  tools: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-y border-slate-200/70 bg-slate-100/60 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies & tools I work with."
          description="Core languages, frameworks, databases, and developer tools from my engineering coursework and production web work."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            const accent = ACCENT_MAP[category.id] ?? 'bg-sky-500/10 text-sky-500';
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="glass-panel group rounded-2xl border border-slate-200/80 p-6 transition-shadow hover:border-sky-400/50 hover:shadow-lg hover:shadow-sky-500/5 dark:border-slate-800/80 dark:hover:border-sky-500/40"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors group-hover:border-slate-300 dark:border-slate-700/80 dark:bg-slate-800/75 dark:text-slate-200 dark:group-hover:border-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
