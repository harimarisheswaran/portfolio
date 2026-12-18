import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Eye,
  Globe,
  LayoutDashboard,
  ListChecks,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/resumeData';
import { SectionHeading } from './SectionHeading';
import { GithubIcon } from './SocialIcons';

const FILTERS: Array<'All' | 'WordPress' | 'Angular'> = ['All', 'WordPress', 'Angular'];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'WordPress' | 'Angular'>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [eventDeskTab, setEventDeskTab] = useState<'dashboard' | 'events' | 'form'>('dashboard');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Live websites & SaaS frontend work."
            description="Production WordPress websites, an online e-commerce storefront, and a multi-module Angular SaaS frontend."
          />

          {/* Filter Tabs */}
          <div className="inline-flex w-fit rounded-xl border border-slate-200 bg-white/80 p-1 dark:border-slate-800 dark:bg-slate-900/70">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-0 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="glass-panel group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 transition hover:border-sky-400/50 hover:shadow-xl hover:shadow-sky-500/5 dark:border-slate-800/80 dark:hover:border-sky-500/40"
            >
              {/* Screenshot Preview */}
              <div
                onClick={() => {
                  setSelectedProject(project);
                  setEventDeskTab('dashboard');
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                    setEventDeskTab('dashboard');
                  }
                }}
                aria-label={`Preview ${project.title}`}
                className="relative cursor-pointer overflow-hidden border-b border-slate-200/80 bg-slate-900 dark:border-slate-800"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} preview screenshot`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Top Badge */}
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {project.badge}
                </div>

                {/* Hover inspect hint */}
                <div className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-slate-950/75 px-2.5 py-1 text-xs font-medium text-slate-200 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  <Eye className="h-3.5 w-3.5 text-sky-400" />
                  Preview
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div>
                  <p className="font-mono text-xs font-medium text-sky-600 dark:text-sky-400">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                </div>

                {/* Main Features */}
                <div className="mt-5">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Main Features
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {project.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500 dark:text-sky-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/75 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Visit {project.liveLabel}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(project);
                        setEventDeskTab('dashboard');
                      }}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Open Interactive Demo
                    </button>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Preview / EventDesk Interactive Demo Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0B1120]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-2.5 py-0.5 text-xs font-semibold text-sky-600 dark:text-sky-400">
                    {selectedProject.badge}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedProject.hasInteractiveDemo ? (
                <div className="mt-5">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                        <span className="ml-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                          EventDesk · Angular SaaS Module Preview
                        </span>
                      </div>
                      <div className="flex gap-1.5">
                        {(
                          [
                            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                            { id: 'events', label: 'Schedule', icon: CalendarDays },
                            { id: 'form', label: 'Event Form', icon: ListChecks },
                          ] as const
                        ).map((tab) => {
                          const Icon = tab.icon;
                          const active = eventDeskTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setEventDeskTab(tab.id)}
                              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                                active
                                  ? 'bg-sky-500 text-white'
                                  : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5" />
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {eventDeskTab === 'dashboard' && (
                      <div className="mt-4 space-y-4">
                        <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                          <img
                            src={selectedProject.image}
                            alt="EventDesk Dashboard Preview"
                            className="w-full object-cover"
                          />
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Switch tabs above to inspect sample Angular SaaS screens: Schedule &amp; Reusable Event Form components.
                        </p>
                      </div>
                    )}

                    {eventDeskTab === 'events' && (
                      <div className="mt-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                            Multi-Module Event Schedule View
                          </h4>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                            REST API Connected
                          </span>
                        </div>
                        {[
                          { name: 'Tech Summit Keynote', module: 'Conference Module', status: 'Active' },
                          { name: 'Design Systems Workshop', module: 'Workshop Module', status: 'Scheduled' },
                          { name: 'Product Launch Mixer', module: 'Hospitality Module', status: 'Draft' },
                        ].map((row) => (
                          <div
                            key={row.name}
                            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                          >
                            <div className="flex items-center gap-3">
                              <Users className="h-4 w-4 text-sky-500" />
                              <div>
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                  {row.name}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                  {row.module}
                                </p>
                              </div>
                            </div>
                            <span className="rounded-md bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-medium text-sky-600 dark:text-sky-400">
                              {row.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {eventDeskTab === 'form' && (
                      <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
                        <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          Reusable Angular Event Manager Form Component
                        </h4>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                              Event Title
                            </label>
                            <input
                              type="text"
                              readOnly
                              value="Annual Developer Meetup"
                              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                              Module
                            </label>
                            <input
                              type="text"
                              readOnly
                              value="Registration & Check-In"
                              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                            />
                          </div>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Demonstrates structured form controls and consistent component styling used across EventDesk modules.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full object-cover"
                  />
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2.5">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-600"
                    >
                      Visit Live Site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:text-slate-200"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
