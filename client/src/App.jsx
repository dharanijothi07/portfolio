import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
  Code2,
  Brain,
  Award,
  Briefcase,
  GraduationCap,
  Send,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Sparkles,
  FileText,
  ChevronRight,
} from 'lucide-react';
import {
  profileData,
  educationData,
  skillsData,
  projectsData,
  internshipsAndAchievements,
  certificationsData,
} from './data/portfolioData';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Internships', href: '#internships' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          type: 'success',
          message: result.message || 'Message sent successfully!',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: result.error || 'Something went wrong. Please try again.',
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: 'Unable to reach the server. Please ensure the backend is running.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#home" className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-rose-700 text-sm font-extrabold text-white shadow-lg shadow-primary-500/20">
              DJ
            </span>
            <span className="font-display text-white">Dharani J</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-primary-400"
              >
                {link.name}
              </a>
            ))}
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-primary-600/25 transition hover:bg-primary-500"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-800 bg-slate-900 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="/resume.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero / Home Section */}
        <section id="home" className="relative overflow-hidden py-20 sm:py-28">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-primary-600/15 blur-3xl" />
          </div>

          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-7"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-500/30 bg-primary-500/10 px-3.5 py-1.5 text-xs font-medium text-primary-300">
                <Sparkles className="h-3.5 w-3.5" />
                AI &amp; Data Science Undergraduate
              </div>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-primary-400 to-rose-300 bg-clip-text text-transparent">
                  {profileData.name}
                </span>
              </h1>
              <p className="mt-4 text-lg font-medium text-slate-300 sm:text-xl">
                {profileData.title} • {profileData.college}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
                {profileData.about}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition hover:-translate-y-0.5 hover:bg-primary-500"
                >
                  View Projects
                  <ChevronRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
                >
                  Contact Me
                </a>
                <a
                  href="/resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-primary-500/30 bg-primary-500/10 px-5 py-3 text-sm font-semibold text-primary-300 transition hover:bg-primary-500/20"
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-primary-500/50 hover:text-white"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-primary-500/50 hover:text-white"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-primary-500/50 hover:text-white"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center lg:col-span-5"
            >
              <div className="relative">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-primary-600 via-rose-500 to-amber-500 opacity-40 blur-lg" />
                <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-2 shadow-2xl">
                  <img
                    src={profileData.photo}
                    alt={profileData.name}
                    className="h-80 w-80 rounded-2xl object-cover object-top sm:h-96 sm:w-96"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About & Education Section */}
        <section id="about" className="border-t border-slate-900 bg-slate-900/40 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
            >
              <h2 className="font-display text-3xl font-bold text-white">About &amp; Education</h2>
              <p className="mt-3 max-w-3xl text-slate-400">{profileData.about}</p>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {educationData.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 transition hover:border-primary-500/40"
                  >
                    <div className="flex items-center justify-between">
                      <GraduationCap className="h-6 w-6 text-primary-400" />
                      <span className="rounded-full bg-primary-500/10 px-3 py-1 text-xs font-medium text-primary-300">
                        {edu.highlight}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{edu.institution}</p>
                    <p className="mt-4 text-sm font-semibold text-primary-300">{edu.score}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="border-t border-slate-900 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
            >
              <h2 className="font-display text-3xl font-bold text-white">Skills</h2>
              <p className="mt-2 text-slate-400">
                Core technical competencies and personal strengths.
              </p>

              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {skillsData.map((skill) => (
                  <div
                    key={skill.name}
                    className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:-translate-y-1 hover:border-primary-500/40"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10 text-primary-400">
                      <Code2 className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-xs font-medium uppercase tracking-wider text-primary-400">
                      {skill.category}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {skill.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">{skill.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {skill.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="border-t border-slate-900 bg-slate-900/40 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
            >
              <h2 className="font-display text-3xl font-bold text-white">Projects</h2>
              <p className="mt-2 text-slate-400">
                Practical AI &amp; Machine Learning applications built to solve real-world problems.
              </p>

              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {projectsData.map((project) => (
                  <div
                    key={project.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/90 p-6 transition hover:border-primary-500/50"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/10 px-3 py-1 text-xs font-medium text-primary-300">
                          <Brain className="h-3.5 w-3.5" />
                          {project.category}
                        </span>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 transition hover:text-white"
                          aria-label="GitHub Repository"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-white">
                        {project.shortTitle}
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-slate-400">
                        {project.points.map((pt, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-400 hover:text-primary-300"
                      >
                        View details <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Internships & Achievements Section */}
        <section id="internships" className="border-t border-slate-900 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
            >
              <h2 className="font-display text-3xl font-bold text-white">
                Internships &amp; Achievements
              </h2>
              <p className="mt-2 text-slate-400">
                Industry internships and competitive hackathon participation.
              </p>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {internshipsAndAchievements.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-primary-500/40"
                  >
                    <div className="flex items-center justify-between">
                      <Briefcase className="h-6 w-6 text-primary-400" />
                      <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                        {item.type}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-primary-300">
                      {item.organization}
                    </p>
                    <p className="mt-3 text-sm text-slate-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="border-t border-slate-900 bg-slate-900/40 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
            >
              <h2 className="font-display text-3xl font-bold text-white">Certifications</h2>
              <p className="mt-2 text-slate-400">
                Verified credentials across AI, Data Visualisation, Java Full Stack, and Salesforce.
              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {certificationsData.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition hover:border-primary-500/40"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-400">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-xs font-medium text-primary-400">{cert.category}</span>
                      <h3 className="mt-0.5 font-display text-base font-semibold text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">Issued by {cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Resume Download Banner */}
        <section id="resume" className="border-t border-slate-900 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-primary-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-primary-950/40 p-8 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-600/20 text-primary-400">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Looking for my full resume?
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    View or download a clean, print-ready copy of my resume.
                  </p>
                </div>
              </div>
              <a
                href="/resume.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition hover:bg-primary-500"
              >
                <Download className="h-4 w-4" />
                View / Download Resume
              </a>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="border-t border-slate-900 bg-slate-900/40 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="font-display text-3xl font-bold text-white">Get in Touch</h2>
                <p className="mt-3 text-slate-400">
                  Have a question, project idea, or opportunity? Send me a message using the form
                  and it will be stored directly in my database.
                </p>

                <div className="mt-8 space-y-4">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="flex items-center gap-3 text-sm text-slate-300 hover:text-primary-400"
                  >
                    <Mail className="h-5 w-5 text-primary-400" />
                    {profileData.email}
                  </a>
                  <a
                    href={profileData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-slate-300 hover:text-primary-400"
                  >
                    <Github className="h-5 w-5 text-primary-400" />
                    github.com/dharanijothi07
                  </a>
                  <a
                    href={profileData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-slate-300 hover:text-primary-400"
                  >
                    <Linkedin className="h-5 w-5 text-primary-400" />
                    linkedin.com/in/dharani-j-a0ab9337a
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-300">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Internship Opportunity / Collaboration"
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none"
                    />
                  </div>

                  <div className="mt-5">
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your message here..."
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none"
                    />
                  </div>

                  {status.type !== 'idle' && (
                    <div
                      className={`mt-5 flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
                        status.type === 'success'
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                          : 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {status.type === 'success' ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                      ) : (
                        <AlertCircle className="h-4 w-4 shrink-0" />
                      )}
                      <span>{status.message}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition hover:bg-primary-500 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-8 text-center text-sm text-slate-500">
        <div className="mx-auto max-w-6xl px-4">
          © {new Date().getFullYear()} {profileData.name}. Built with React, Express &amp; SQLite.
        </div>
      </footer>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-medium text-primary-400">
                  {selectedProject.category}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {selectedProject.points.map((pt, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
