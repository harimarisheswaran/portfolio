import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { SectionHeading } from './SectionHeading';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (data.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!data.subject.trim()) {
      nextErrors.subject = 'Please add a short subject.';
    } else if (data.subject.trim().length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!data.message.trim()) {
      nextErrors.message = 'Please write your message.';
    } else if (data.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (touched[field]) {
      setErrors(validate(updated));
    }
    if (submitted) setSubmitted(false);
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API fallback ignored if blocked
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    values.subject || 'Opportunity for Website Developer'
  )}&body=${encodeURIComponent(
    `Hi Hari,\n\n${values.message}\n\nBest regards,\n${values.name}${
      values.email ? ` (${values.email})` : ''
    }`
  )}`;

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Me"
          title="Let's build something great together."
          description="Reach out for web development roles, internships, or freelance opportunities."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl border border-slate-200/80 p-6 dark:border-slate-800/80">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Prefer direct outreach? Connect with me via email, phone, or social links below.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-800 hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-400"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3.5 text-sm font-medium text-slate-800 transition hover:border-sky-400/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>{PROFILE.phone}</span>
                </a>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3.5 text-sm font-medium text-slate-800 transition hover:border-sky-400/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <LinkedinIcon className="h-4 w-4" />
                  </span>
                  <span>{PROFILE.linkedinDisplay}</span>
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3.5 text-sm font-medium text-slate-800 transition hover:border-sky-400/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-500/10 text-slate-700 dark:text-slate-300">
                    <GithubIcon className="h-4 w-4" />
                  </span>
                  <span>{PROFILE.githubDisplay}</span>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-panel rounded-2xl border border-slate-200/80 p-6 sm:p-8 lg:col-span-7 dark:border-slate-800/80"
          >
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Fill out the form below — fields are validated in real time.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-5 flex flex-col gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-200"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <p className="font-semibold">
                      Message validated and ready to send!
                    </p>
                    <p className="mt-0.5 text-xs opacity-90">
                      Thank you, {values.name}. Since this portfolio is hosted as a static site, click below to dispatch your message directly via your email client, or reach me at {PROFILE.email}.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setValues({ name: '', email: '', subject: '', message: '' });
                      setTouched({});
                      setErrors({});
                      setSubmitted(false);
                    }}
                    className="cursor-pointer rounded-lg border border-emerald-600/30 px-3 py-2 text-xs font-medium hover:bg-emerald-500/10"
                  >
                    Reset Form
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    placeholder="e.g. Priya Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-2 w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500 ${
                      errors.name
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 dark:border-slate-700'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-2 w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500 ${
                      errors.email
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 dark:border-slate-700'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  onBlur={() => handleBlur('subject')}
                  placeholder="Web Developer Role / Project Inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`mt-2 w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500 ${
                    errors.subject
                      ? 'border-rose-500 focus:ring-rose-500/30'
                      : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 dark:border-slate-700'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  placeholder="Tell me about your team, role, or project..."
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-2 w-full resize-none rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500 ${
                    errors.message
                      ? 'border-rose-500 focus:ring-rose-500/30'
                      : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 dark:border-slate-700'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">{errors.message}</p>
                )}
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:shadow-sky-500/35 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
