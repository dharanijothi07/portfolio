import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowRight,
  Brain,
  Award,
  Briefcase,
  Send,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Sparkles,
  FileText,
  MapPin,
  Trophy,
  Cpu,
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
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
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

  const allSkillTags = skillsData.flatMap((s) => s.tags);

  return (
    <div className="min-h-screen bg-[#070707] text-neutral-100">
      {/* Top Editorial Micro-Bar & Navigation */}
      <header className="sticky top-0 z-50 border-b border-neutral-900 bg-[#070707]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#home" className="flex flex-col leading-none">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-red-500">
              AI &amp; Data Science
            </span>
            <span className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-neutral-400">
              Dharani J
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-400 transition-colors hover:text-red-500"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-neutral-400">
              Available for Opportunities
              <Sparkles className="h-3 w-3 text-red-500" />
            </span>
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-red-600/60 bg-red-600/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-red-400 transition hover:bg-red-600 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded p-1.5 text-neutral-300 hover:bg-neutral-900 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-neutral-900 bg-[#0b0b0b] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-300 hover:text-red-500"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="/resume.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 border border-red-600 bg-red-600/15 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-red-400"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION — Full-section background image + giant crimson "PORTFOLIO" + portrait cutout */}
        <section
          id="home"
          className="relative overflow-hidden border-b border-neutral-900 pb-16 pt-6 sm:pb-24 sm:pt-10"
          style={{
            backgroundImage: 'url(/hero-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Subtle dark overlay for cinematic contrast & readability */}
          <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-black/45 via-black/35 to-[#070707]" />

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
            {/* Giant Background Display Wordmark (z-0) */}
            <div className="relative flex flex-col items-center">
              <h2
                aria-hidden="true"
                className="pointer-events-none relative z-0 select-none text-center font-display text-[19vw] font-bold uppercase leading-[0.82] tracking-tight text-transparent sm:text-[150px] lg:text-[195px]"
                style={{
                  backgroundImage: 'linear-gradient(180deg, #dc2626 0%, #7f1d1d 65%, #070707 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                }}
              >
                PORTFOLIO
              </h2>

              {/* Main 3-Column Editorial Hero Grid overlapping the PORTFOLIO text (z-10) */}
              <div className="relative z-10 -mt-14 grid w-full items-end gap-8 sm:-mt-28 lg:-mt-36 lg:grid-cols-12">
                {/* Left Column: Script greeting + Bold Name + Bio */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={fadeInUp}
                  className="order-2 lg:order-1 lg:col-span-4 lg:pb-6"
                >
                  <p className="font-script text-2xl text-neutral-200 sm:text-3xl">
                    Hello, I&apos;m
                  </p>
                  <h1 className="mt-1 font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
                    {profileData.name}
                  </h1>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-red-500">
                    {profileData.title}
                  </p>
                  <p className="mt-1 text-xs text-neutral-400">{profileData.college}</p>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    {profileData.about}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 bg-red-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-red-500"
                    >
                      View Projects
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 border border-neutral-500/50 bg-transparent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-100 transition hover:border-red-500"
                    >
                      Contact Me
                    </a>
                  </div>
                </motion.div>

                {/* Center Column: Background-Free Portrait Cutout */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="order-1 flex justify-center lg:order-2 lg:col-span-5"
                >
                  <img
                    src={profileData.photo}
                    alt={profileData.name}
                    className="pointer-events-none relative z-20 h-[400px] w-auto max-w-none select-none object-contain sm:h-[490px] lg:h-[540px]"
                    style={{
                      maskImage:
                        'linear-gradient(to bottom, black 55%, rgba(0,0,0,0.8) 72%, rgba(0,0,0,0.35) 86%, transparent 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, black 55%, rgba(0,0,0,0.8) 72%, rgba(0,0,0,0.35) 86%, transparent 100%)',
                    }}
                  />
                </motion.div>

                {/* Right Column: Sparkle Tagline + 3 Editorial Stats */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={fadeInUp}
                  className="order-3 flex flex-col justify-between gap-6 lg:col-span-3 lg:pb-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-500/40 bg-transparent">
                      <Sparkles className="h-4 w-4 text-red-500" />
                    </div>
                    <p className="text-xs leading-relaxed text-neutral-200 drop-shadow">
                      Turning ideas into practical AI &amp; data-driven solutions.
                    </p>
                  </div>

                  <div className="space-y-4 border-t border-neutral-900 pt-4">
                    <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
                      <span className="font-display text-3xl font-bold text-red-500">8.5</span>
                      <span className="text-right text-[11px] uppercase tracking-[0.15em] text-neutral-400">
                        B.Tech
                        <br />
                        CGPA
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
                      <span className="font-display text-3xl font-bold text-red-500">3+</span>
                      <span className="text-right text-[11px] uppercase tracking-[0.15em] text-neutral-400">
                        AI &amp; ML
                        <br />
                        Projects
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-3xl font-bold text-red-500">4+</span>
                      <span className="text-right text-[11px] uppercase tracking-[0.15em] text-neutral-400">
                        Verified
                        <br />
                        Certifications
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* SELECTED PROJECTS — 3-Column Editorial Showcase */}
        <section id="projects" className="border-b border-neutral-900 py-16 sm:py-20">
          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 flex items-end justify-between border-b border-neutral-900 pb-4">
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
                Selected Projects
              </h2>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400 transition hover:text-red-500"
              >
                View All Projects <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {projectsData.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeInUp}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer"
                >
                  {/* Dark Editorial Project Preview Box */}
                  <div className="relative flex h-48 flex-col justify-between overflow-hidden border border-neutral-800 bg-gradient-to-br from-[#141414] to-[#0a0a0a] p-6 transition group-hover:border-red-600/60">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-red-500">
                        <Brain className="h-3.5 w-3.5" />
                        {project.category}
                      </span>
                      <Cpu className="h-4 w-4 text-neutral-700 transition group-hover:text-red-500" />
                    </div>
                    <div>
                      <p className="font-display text-xl font-bold uppercase leading-tight text-white">
                        {project.shortTitle}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-neutral-800 bg-[#070707] px-2 py-0.5 text-[10px] uppercase tracking-wider text-neutral-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Numbered Footer Row matching reference 01, 02, 03 */}
                  <div className="mt-3 flex items-center justify-between border-b border-neutral-900 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl font-bold text-red-600">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                          {project.shortTitle}
                        </h3>
                        <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                          {project.category}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-neutral-500 transition group-hover:translate-x-1 group-hover:text-red-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 3-COLUMN EDITORIAL GRID: Education & Skills | Internships & Achievements | Crimson Quote Card */}
        <section id="about" className="border-b border-neutral-900 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
            {/* Column 1: Education & Skills */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
              className="lg:col-span-4"
            >
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                Education &amp; Skills
              </h2>

              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-red-500">
                Education
              </p>
              <div className="mt-4 space-y-4">
                {educationData.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex items-start justify-between gap-4 border-b border-neutral-900 pb-3"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-white">{edu.degree}</h3>
                      <p className="mt-0.5 text-xs text-neutral-500">{edu.institution}</p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-red-500">
                      {edu.score}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-red-500">
                Skills
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {allSkillTags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-neutral-800 bg-[#111111] px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-neutral-300 transition hover:border-red-600/60 hover:text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Column 2: Internships & Achievements (Numbered Timeline) */}
            <motion.div
              id="internships"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
              className="lg:col-span-5 lg:border-l lg:border-neutral-900 lg:pl-8"
            >
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                Internships &amp; Achievements
              </h2>

              <div className="mt-6 space-y-6">
                {internshipsAndAchievements.map((item, idx) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <span className="mt-2 font-display text-sm font-bold text-red-600">
                      0{idx + 1}
                    </span>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-red-600/50 bg-[#111111] text-red-500">
                      {item.type === 'Hackathon' ? (
                        <Trophy className="h-4 w-4" />
                      ) : (
                        <Briefcase className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-red-500">
                        {item.organization} • {item.type}
                      </p>
                      <h3 className="mt-0.5 text-sm font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Column 3: Crimson-Red Editorial Quote Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
              className="flex flex-col justify-between bg-gradient-to-b from-red-800 via-red-900 to-[#1a0505] p-8 lg:col-span-3"
            >
              <div>
                <span className="font-display text-5xl leading-none text-red-400/80">“</span>
                <p className="mt-3 text-base font-medium leading-relaxed text-neutral-100">
                  Driven to turn ideas into practical AI solutions through continuous learning and
                  hands-on experimentation.
                </p>
                <p className="mt-6 font-script text-2xl text-white">Dharani J</p>
              </div>

              <div className="mt-8 border-t border-red-500/30 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-red-200">
                  Let&apos;s Create
                  <br />
                  Something Great
                  <br />
                  Together.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CERTIFICATIONS & RESUME */}
        <section id="certifications" className="border-b border-neutral-900 py-16 sm:py-20">
          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-900 pb-4">
              <div>
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
                  Certifications
                </h2>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-neutral-500">
                  Verified Credentials &amp; Training
                </p>
              </div>
              <a
                href="/resume.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-red-600 bg-red-600/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-red-400 transition hover:bg-red-600 hover:text-white"
              >
                <FileText className="h-4 w-4" />
                View / Download Resume
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {certificationsData.map((cert, idx) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between border border-neutral-800 bg-[#0d0d0d] p-5 transition hover:border-red-600/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xl font-bold text-red-600">
                        0{idx + 1}
                      </span>
                      <Award className="h-4 w-4 text-neutral-600" />
                    </div>
                    <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-red-500">
                      {cert.category}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold leading-snug text-white">
                      {cert.title}
                    </h3>
                  </div>
                  <p className="mt-4 border-t border-neutral-900 pt-3 text-xs text-neutral-400">
                    {cert.issuer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION — "LET'S WORK TOGETHER" */}
        <section id="contact" className="py-16 sm:py-20">
          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              {/* Left: Editorial Heading & Direct Contact */}
              <div className="lg:col-span-5">
                <h2 className="font-display text-4xl font-bold uppercase leading-none text-white sm:text-5xl">
                  Let&apos;s Work
                  <br />
                  Together
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                  I&apos;m currently open for internships, AI/ML collaborations, and software
                  development opportunities. Send a message and it will be saved directly to my
                  database.
                </p>

                <div className="mt-8 space-y-4">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="flex items-center gap-4 text-sm text-neutral-300 transition hover:text-red-400"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-red-600/50 bg-[#111111] text-red-500">
                      <Mail className="h-4 w-4" />
                    </span>
                    {profileData.email}
                  </a>
                  <a
                    href={profileData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-sm text-neutral-300 transition hover:text-red-400"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-red-600/50 bg-[#111111] text-red-500">
                      <Github className="h-4 w-4" />
                    </span>
                    github.com/dharanijothi07
                  </a>
                  <a
                    href={profileData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-sm text-neutral-300 transition hover:text-red-400"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-red-600/50 bg-[#111111] text-red-500">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    linkedin.com/in/dharani-j-a0ab9337a
                  </a>
                  <div className="flex items-center gap-4 text-sm text-neutral-400">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-red-600/50 bg-[#111111] text-red-500">
                      <MapPin className="h-4 w-4" />
                    </span>
                    {profileData.college}
                  </div>
                </div>
              </div>

              {/* Right: Working Contact Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  className="border border-neutral-800 bg-[#0d0d0d] p-6 sm:p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400"
                      >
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
                        className="mt-2 w-full border border-neutral-800 bg-[#070707] px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:border-red-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400"
                      >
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
                        className="mt-2 w-full border border-neutral-800 bg-[#070707] px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:border-red-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="subject"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400"
                    >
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
                      className="mt-2 w-full border border-neutral-800 bg-[#070707] px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:border-red-600 focus:outline-none"
                    />
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400"
                    >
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
                      className="mt-2 w-full border border-neutral-800 bg-[#070707] px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:border-red-600 focus:outline-none"
                    />
                  </div>

                  {status.type !== 'idle' && (
                    <div
                      className={`mt-5 flex items-center gap-2 px-4 py-3 text-sm ${
                        status.type === 'success'
                          ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                          : 'border border-red-500/30 bg-red-500/10 text-red-300'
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
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-red-600 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500 disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-900 py-6 text-center text-xs uppercase tracking-[0.16em] text-neutral-600">
        © {new Date().getFullYear()} {profileData.name} • AI &amp; Data Science Portfolio
      </footer>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg border border-neutral-800 bg-[#0d0d0d] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-red-500">
                  {selectedProject.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="p-1 text-neutral-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-neutral-300">
              {selectedProject.points.map((pt, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-neutral-800 bg-[#070707] px-2.5 py-1 text-[11px] uppercase tracking-wider text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-red-500"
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
