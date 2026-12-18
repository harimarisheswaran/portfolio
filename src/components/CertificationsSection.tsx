import { motion } from 'framer-motion';
import { Award, BadgeCheck, Cpu, Trophy } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/resumeData';
import { SectionHeading } from './SectionHeading';

const CATEGORY_META: Record<
  CertificationItem['category'],
  { icon: React.ComponentType<{ className?: string }>; badge: string }
> = {
  Certification: {
    icon: BadgeCheck,
    badge: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  },
  Internship: {
    icon: Award,
    badge: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  },
  Workshop: {
    icon: Cpu,
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  Symposium: {
    icon: Trophy,
    badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
};

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative border-y border-slate-200/70 bg-slate-100/60 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Achievements"
          title="Continuous learning & hands-on training."
          description="Technical certifications, industry internships, workshops, and academic symposium participation."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const meta = CATEGORY_META[cert.category];
            const Icon = meta.icon;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                className="glass-panel flex items-start gap-4 rounded-2xl border border-slate-200/80 p-5 transition hover:border-sky-400/50 hover:shadow-md dark:border-slate-800/80 dark:hover:border-sky-500/40"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${meta.badge}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${meta.badge}`}
                  >
                    {cert.category}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {cert.issuer}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
