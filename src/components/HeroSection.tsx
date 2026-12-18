import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Subtle Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/15"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.title} · Open to Software & Web Development Roles
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-4 font-mono text-xs font-medium tracking-wide text-sky-600 sm:text-sm dark:text-sky-400">
              {PROFILE.headlineStack}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {PROFILE.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                onClick={scrollToProjects}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:shadow-sky-500/40 focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:outline-none dark:focus:ring-offset-[#070B14]"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <motion.a
                href={PROFILE.resumePath}
                download="Hari_Marish_Eswaran_Resume.pdf"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 rounded-xl border border-slate-300 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-sky-400 hover:text-sky-600 focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:text-sky-400 dark:focus:ring-offset-[#070B14]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </motion.a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Connect:
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-sky-500/35 via-indigo-500/25 to-emerald-400/25 blur-xl"
              />
              <div className="glass-panel relative overflow-hidden rounded-3xl border border-slate-200/90 p-5 shadow-2xl dark:border-slate-800/90">
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200/70 bg-white dark:border-slate-800">
                  {!imgError ? (
                    <img
                      src="/images/profile-avatar.jpg"
                      alt="Hari Marish Eswaran — Website Developer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top transition duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-sky-950 p-8 text-center">
                      <span className="font-display text-5xl font-extrabold tracking-tight text-white">
                        {PROFILE.initials}
                      </span>
                      <span className="mt-2 text-sm font-medium text-sky-300">
                        {PROFILE.title}
                      </span>
                    </div>
                  )}

                  {/* Bottom overlay label */}
                  <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-display text-sm font-semibold text-white">
                          {PROFILE.name}
                        </p>
                        <p className="flex items-center gap-1 text-xs text-slate-300">
                          <MapPin className="h-3 w-3 text-sky-400" />
                          {PROFILE.location}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2.5 py-1 text-[11px] font-medium text-sky-300">
                        <Sparkles className="h-3 w-3" />
                        Web Dev
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Resume Highlights */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-900/60">
                    <p className="text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Core Focus
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
                      React · Angular · WP
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-900/60">
                    <p className="text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Education
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
                      B.E. CSE (8.1 CGPA)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
