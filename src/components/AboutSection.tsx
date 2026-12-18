import { motion } from 'framer-motion';
import { BarChart3, Code2, GraduationCap, Languages } from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Designing responsive web experiences backed by analytical thinking."
          description="A closer look at my background, education, and approach to building user-friendly digital solutions."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Main Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="glass-panel rounded-2xl border border-slate-200/80 p-6 sm:p-8 lg:col-span-7 dark:border-slate-800/80"
          >
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Professional Introduction
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {PROFILE.summary}
            </p>

            <div className="mt-6 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
              <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Career Focus & Interests
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {PROFILE.careerObjective}
              </p>
            </div>
          </motion.div>

          {/* Right Highlights */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="glass-panel rounded-2xl border border-slate-200/80 p-5 dark:border-slate-800/80"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Web & Production Delivery
                  </h4>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Experience shipping client-facing websites, e-commerce storefronts, and SaaS frontends with WordPress, Angular, React, and Django.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="glass-panel rounded-2xl border border-slate-200/80 p-5 dark:border-slate-800/80"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Data Cleaning & Insights
                  </h4>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Skilled in Excel and Power BI for cleaning structured data and creating clear analytical dashboards.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="glass-panel rounded-2xl border border-slate-200/80 p-5 sm:col-span-2 lg:col-span-1 dark:border-slate-800/80"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase dark:text-slate-400">
                      Degree
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      B.E. CSE (2022–2026)
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">CGPA: 8.1 / 10</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Languages className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase dark:text-slate-400">
                      Languages
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      English, Tamil
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Read, Write, Speak</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
