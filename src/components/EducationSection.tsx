import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/resumeData';
import { SectionHeading } from './SectionHeading';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-y border-slate-200/70 bg-slate-100/60 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Timeline"
          description="My engineering degree and foundational schooling milestones."
        />

        <div className="relative mt-12 ml-3 border-l-2 border-slate-200 pl-8 sm:ml-6 sm:pl-10 dark:border-slate-800">
          {EDUCATION.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative mb-10 last:mb-0"
            >
              {/* Timeline dot */}
              <span className="absolute -left-[43px] flex h-7 w-7 items-center justify-center rounded-full border-2 border-sky-500 bg-white text-sky-600 shadow-sm sm:-left-[51px] dark:bg-[#070B14] dark:text-sky-400">
                <GraduationCap className="h-3.5 w-3.5" />
              </span>

              <div className="glass-panel rounded-2xl border border-slate-200/80 p-6 transition hover:border-sky-400/50 dark:border-slate-800/80 dark:hover:border-sky-500/40">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sky-600 dark:text-sky-400">
                      {item.institution}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      <Award className="h-3.5 w-3.5" />
                      {item.score}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
