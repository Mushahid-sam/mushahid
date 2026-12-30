import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  Copy,
  Download,
  Expand,
  ExternalLink,
  FlaskConical,
  Globe,
  GraduationCap,
  Mail,
} from 'lucide-react';
import { LightboxModal } from './components/LightboxModal';
import { MobileNav } from './components/MobileNav';
import { ResearchProjectCard } from './components/ResearchProjectCard';
import { ScientificMLSection } from './components/ScientificMLSection';
import { Sidebar } from './components/Sidebar';
import {
  ABOUT_PARAGRAPHS,
  ACHIEVEMENTS,
  EDUCATION_RECORDS,
  FEATURED_PROJECTS,
  INDUSTRIAL_EXPERIENCE,
  INTERNSHIP_EXPERIENCE,
  NAV_ITEMS,
  OPPORTUNITIES,
  PROFILE,
  PUBLICATIONS,
  RESEARCH_INTERESTS,
  TECHNICAL_SKILLS,
  type ResearchFigure,
} from './data/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [photoUrl, setPhotoUrlState] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem('mushahid_profile_photo');
    } catch {
      return null;
    }
  });
  const setPhotoUrl = useCallback((url: string | null) => {
    setPhotoUrlState(url);
    try {
      if (url) {
        window.localStorage.setItem('mushahid_profile_photo', url);
      } else {
        window.localStorage.removeItem('mushahid_profile_photo');
      }
    } catch {
      // Ignore storage quota errors
    }
  }, []);
  const [lightboxFigure, setLightboxFigure] = useState<ResearchFigure | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  }, []);

  const handleCopy = useCallback((text: string, field: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedField(field);
        window.setTimeout(() => {
          setCopiedField((prev) => (prev === field ? null : prev));
        }, 1800);
      });
    }
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const primaryProjects = FEATURED_PROJECTS.filter((p) => p.tier === 'primary');
  const secondaryProjects = FEATURED_PROJECTS.filter((p) => p.tier === 'secondary');
  const heroFigure = FEATURED_PROJECTS[0]?.figures.find((fig) => fig.id === 'fig-vorticity') ?? null;

  return (
    <div id="top" className="min-h-screen bg-[#F4F6F8] text-[#263445] lg:flex">
      {/* Mobile Compact Sticky Header & Drawer */}
      <MobileNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        photoUrl={photoUrl}
        onPhotoChange={setPhotoUrl}
      />

      {/* Desktop 30% Sticky Navy Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        photoUrl={photoUrl}
        onPhotoChange={setPhotoUrl}
      />

      {/* Main 70% Scrollable Content Area */}
      <main className="flex-1 min-w-0 px-5 py-8 sm:px-8 sm:py-11 lg:px-12 lg:py-12 xl:px-16 xl:py-14">
        <div className="mx-auto max-w-[960px] space-y-16 sm:space-y-20">
          {/* HERO SECTION */}
          <section className="border-b border-[#DCE3EA] pb-12 sm:pb-14">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Computational Engineering &amp; Research Portfolio
            </p>

            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#10243A] leading-[1.08]">
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-[16.5px] sm:text-lg font-semibold text-[#173B5E]">
              {PROFILE.title}
            </p>

            <p className="mt-2 text-[14.5px] text-[#516173] leading-relaxed">
              <span className="font-medium text-[#263445]">{PROFILE.degreeLine}</span>
              <br />
              <span>{PROFILE.institutionLine}</span>
            </p>

            <p className="mt-6 max-w-3xl text-[15.5px] sm:text-[16px] leading-[1.7] text-[#263445]">
              {PROFILE.heroIntro}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="no-print mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleNavigate('projects')}
                className="inline-flex items-center gap-2 rounded-md bg-[#10243A] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#173B5E] transition-colors"
              >
                <span>Explore My Research</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('experience')}
                className="inline-flex items-center gap-2 rounded-md bg-[#3B82C4] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#25639C] transition-colors"
              >
                <span>View My Experience</span>
              </button>

              <button
                type="button"
                disabled
                title="CV download will activate once a CV PDF file is supplied."
                aria-disabled="true"
                className="inline-flex items-center gap-2 rounded-md border border-[#CFD8E2] bg-white/80 px-4 py-2.5 text-[13.5px] font-medium text-[#516173] opacity-75"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-md border border-[#CFD8E2] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#10243A] hover:border-[#3B82C4] hover:text-[#173B5E] transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </div>
            <p className="no-print mt-2.5 font-mono text-[11px] text-[#516173]">
              Note: CV download is intentionally inactive until an official CV PDF is attached.
            </p>

            {/* Concise Quantitative Highlights Row */}
            <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-5 border-t border-[#DCE3EA] pt-6">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#516173]">
                  Peak Efficiency
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#10243A]">
                  13.32%
                </p>
                <p className="text-[12px] text-[#516173]">2D URANS · Re = 100,000</p>
              </div>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#516173]">
                  Blind Surrogate R²
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#10243A]">
                  0.9913
                </p>
                <p className="text-[12px] text-[#516173]">GPR-M52 · 10 unseen runs</p>
              </div>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#516173]">
                  SINDy v2 Fit
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#10243A]">
                  0.9925
                </p>
                <p className="text-[12px] text-[#516173]">11,000 moment steps</p>
              </div>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#516173]">
                  ECU Actuation Cost
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#10243A]">
                  0.0025%
                </p>
                <p className="text-[12px] text-[#516173]">3.39× passive @ Re=288,518</p>
              </div>
            </div>

            {/* Featured CFD Figure from Uploaded Portfolio */}
            {heroFigure && (
              <figure className="mt-8 rounded-lg border border-[#CFD8E2] bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setLightboxFigure(heroFigure)}
                  className="group relative block w-full bg-white text-left focus-visible:outline-offset-[-2px]"
                  aria-label={`Enlarge ${heroFigure.label}`}
                >
                  <img
                    src={heroFigure.src}
                    alt={heroFigure.alt}
                    className="w-full max-h-[300px] sm:max-h-[340px] object-contain bg-white transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded bg-[#10243A]/85 px-2.5 py-1 font-mono text-[10.5px] text-white opacity-85 group-hover:opacity-100 transition-opacity">
                    <Expand className="h-3 w-3" />
                    Enlarge Figure
                  </span>
                </button>
                <figcaption className="border-t border-[#EDF1F5] bg-[#FAFBFD] px-4 py-2.5 text-[12px] leading-relaxed text-[#516173]">
                  <span className="font-mono font-semibold text-[#173B5E]">{heroFigure.label}</span>
                  <span className="mx-1.5 text-[#9AA8B8]">—</span>
                  <span>{heroFigure.caption}</span>
                </figcaption>
              </figure>
            )}
          </section>

          {/* ABOUT ME */}
          <section id="about" className="scroll-mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Profile
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10243A]">About Me</h2>
            <div className="mt-5 rounded-lg border border-[#DCE3EA] bg-white p-6 sm:p-7 space-y-4">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx} className="text-[15px] leading-[1.75] text-[#263445]">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          {/* RESEARCH INTERESTS */}
          <section id="interests" className="scroll-mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Focus Areas
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10243A]">
              Research Interests
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RESEARCH_INTERESTS.map((interest) => (
                <div
                  key={interest.code}
                  className="rounded-lg border border-[#DCE3EA] bg-white p-5 transition-colors hover:border-[#3B82C4]/60"
                >
                  <span className="font-mono text-[11px] font-semibold text-[#3B82C4] tabular-nums">
                    {interest.code}
                  </span>
                  <h3 className="mt-1 text-[15px] font-bold text-[#10243A] leading-snug">
                    {interest.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#516173]">
                    {interest.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* FEATURED RESEARCH PROJECTS */}
          <section id="projects" className="scroll-mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Research Portfolio
            </p>
            <div className="mt-1.5 flex flex-wrap items-end justify-between gap-2">
              <h2 className="text-2xl font-bold tracking-tight text-[#10243A]">
                Featured Research Projects
              </h2>
              <p className="font-mono text-[11.5px] text-[#516173]">
                M.Tech Thesis Series (01–03) &amp; Undergraduate Capstone (04)
              </p>
            </div>
            <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-[#516173]">
              Core graduate investigations integrating 2D URANS fluid–structure interaction, leakage-free machine learning surrogates, and sparse nonlinear control. Click any figure inside an expanded card to inspect it in full detail.
            </p>

            {/* Primary M.Tech Projects */}
            <div className="mt-6 space-y-6">
              {primaryProjects.map((project, index) => (
                <ResearchProjectCard
                  key={project.id}
                  project={project}
                  defaultExpanded={index === 0}
                  onSelectFigure={setLightboxFigure}
                />
              ))}
            </div>

            {/* Secondary Capstone Project */}
            <div className="mt-8">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#516173]">
                Additional Academic Project
              </p>
              <div className="space-y-4">
                {secondaryProjects.map((project) => (
                  <ResearchProjectCard
                    key={project.id}
                    project={project}
                    defaultExpanded={false}
                    onSelectFigure={setLightboxFigure}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* SCIENTIFIC MACHINE LEARNING */}
          <ScientificMLSection />

          {/* INDUSTRIAL EXPERIENCE */}
          <section id="experience" className="scroll-mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Industry Background
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10243A]">
              Industrial Experience
            </h2>

            <div className="mt-5 rounded-lg border border-[#DCE3EA] bg-white p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EDF1F5] pb-4">
                <div>
                  <div className="flex items-center gap-2 text-[#173B5E]">
                    <Building2 className="h-4.5 w-4.5 shrink-0 text-[#3B82C4]" />
                    <h3 className="text-[17px] font-bold text-[#10243A]">
                      {INDUSTRIAL_EXPERIENCE.company}
                    </h3>
                  </div>
                  <p className="mt-1 text-[14.5px] font-semibold text-[#173B5E]">
                    {INDUSTRIAL_EXPERIENCE.role}
                  </p>
                </div>
                <span className="font-mono text-[12px] font-medium tabular-nums text-[#516173]">
                  {INDUSTRIAL_EXPERIENCE.period}
                </span>
              </div>

              <p className="mt-4 text-[14.5px] leading-relaxed text-[#263445]">
                {INDUSTRIAL_EXPERIENCE.summary}
              </p>

              <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 text-[13.5px] leading-relaxed text-[#263445]">
                {INDUSTRIAL_EXPERIENCE.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B82C4]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* INTERNSHIP */}
          <section id="internship" className="scroll-mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Laboratory Exposure
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10243A]">Internship</h2>

            <div className="mt-5 rounded-lg border border-[#DCE3EA] bg-white p-6 sm:p-7">
              <div className="flex items-start gap-2.5">
                <FlaskConical className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#3B82C4]" />
                <div>
                  <h3 className="text-[17px] font-bold text-[#10243A]">
                    {INTERNSHIP_EXPERIENCE.organization}
                  </h3>
                  <p className="mt-0.5 text-[14px] font-semibold text-[#173B5E]">
                    {INTERNSHIP_EXPERIENCE.role}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[14.5px] leading-relaxed text-[#263445]">
                {INTERNSHIP_EXPERIENCE.summary}
              </p>

              <ul className="mt-4 space-y-2 text-[13.5px] leading-relaxed text-[#263445]">
                {INTERNSHIP_EXPERIENCE.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B82C4]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* TECHNICAL SKILLS */}
          <section id="skills" className="scroll-mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Toolbox
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10243A]">
              Technical Skills
            </h2>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TECHNICAL_SKILLS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-lg border border-[#DCE3EA] bg-white p-5"
                >
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B5E] border-b border-[#EDF1F5] pb-2">
                    {group.category}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-[13.5px] text-[#263445]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B82C4]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* EDUCATION */}
          <section id="education" className="scroll-mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Academic Background
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10243A]">Education</h2>

            <div className="mt-5 space-y-4">
              {EDUCATION_RECORDS.map((record) => (
                <div
                  key={record.degree}
                  className="rounded-lg border border-[#DCE3EA] bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#3B82C4]" />
                      <div>
                        <h3 className="text-[16px] font-bold text-[#10243A]">{record.degree}</h3>
                        <p className="mt-0.5 text-[14px] font-medium text-[#173B5E]">
                          {record.institution}
                        </p>
                      </div>
                    </div>
                    <div className="text-right font-mono text-[12px] tabular-nums">
                      <p className="font-semibold text-[#10243A]">{record.period}</p>
                      {record.metric && (
                        <p className="mt-0.5 text-[#516173]">{record.metric}</p>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 pl-7 text-[13.5px] leading-relaxed text-[#516173]">
                    {record.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ACHIEVEMENTS */}
          <section id="achievements" className="scroll-mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Recognition
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10243A]">
              Achievements
            </h2>

            <div className="mt-5 rounded-lg border border-[#DCE3EA] bg-white divide-y divide-[#EDF1F5]">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.code} className="flex items-start gap-4 p-5 sm:px-6">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#3B82C4]" />
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-[#10243A]">{item.title}</h3>
                    <p className="mt-1 text-[13px] text-[#516173]">{item.meta}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* PUBLICATIONS */}
          <section id="publications" className="scroll-mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Manuscripts
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10243A]">
              Publications
            </h2>

            <div className="mt-5 space-y-4">
              {PUBLICATIONS.map((pub) => (
                <article
                  key={pub.title}
                  className="rounded-lg border border-[#DCE3EA] bg-white p-6"
                >
                  <div className="flex items-start gap-3">
                    <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#3B82C4]" />
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#516173]">
                        {pub.type} <span className="mx-1.5 text-[#9AA8B8]">·</span>{' '}
                        <span className="font-semibold text-[#173B5E]">{pub.status}</span>
                      </p>
                      <h3 className="mt-1.5 text-[16px] font-bold text-[#10243A] leading-snug">
                        “{pub.title}”
                      </h3>
                      <p className="mt-1.5 text-[13.5px] text-[#516173]">
                        Authors: <span className="font-medium text-[#263445]">{pub.authors}</span>
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* RESEARCH & ENGINEERING OPPORTUNITIES */}
          <section id="opportunities" className="scroll-mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Collaboration &amp; Roles
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10243A]">
              Research &amp; Engineering Opportunities
            </h2>
            <p className="mt-2.5 max-w-3xl text-[14.5px] leading-relaxed text-[#516173]">
              {OPPORTUNITIES.intro}
            </p>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-[#DCE3EA] bg-white p-6">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4.5 w-4.5 text-[#3B82C4]" />
                  <h3 className="text-[15.5px] font-bold text-[#10243A]">
                    Academic &amp; Research
                  </h3>
                </div>
                <ul className="mt-3.5 space-y-2 text-[13.5px] leading-relaxed text-[#263445]">
                  {OPPORTUNITIES.academic.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B82C4]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[#DCE3EA] bg-white p-6">
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4.5 w-4.5 text-[#3B82C4]" />
                  <h3 className="text-[15.5px] font-bold text-[#10243A]">
                    Industry &amp; Engineering
                  </h3>
                </div>
                <ul className="mt-3.5 space-y-2 text-[13.5px] leading-relaxed text-[#263445]">
                  {OPPORTUNITIES.industry.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#10243A]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" className="scroll-mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
              Get in Touch
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10243A]">Contact</h2>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Academic Email */}
              <div className="rounded-lg border border-[#DCE3EA] bg-white p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#516173]">
                    Academic Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.academicEmail}`}
                    className="mt-1.5 block font-mono text-[13px] font-semibold text-[#10243A] hover:text-[#3B82C4] break-all transition-colors"
                  >
                    {PROFILE.academicEmail}
                  </a>
                </div>
                <div className="no-print flex items-center gap-2">
                  <a
                    href={`mailto:${PROFILE.academicEmail}`}
                    className="inline-flex items-center gap-1.5 rounded border border-[#DCE3EA] bg-[#F4F6F8] px-2.5 py-1 text-[12px] font-medium text-[#10243A] hover:border-[#3B82C4]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.academicEmail, 'academic')}
                    className="inline-flex items-center gap-1 rounded border border-[#DCE3EA] bg-white px-2.5 py-1 text-[12px] font-medium text-[#516173] hover:text-[#10243A]"
                  >
                    {copiedField === 'academic' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#173B5E]" />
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
              </div>

              {/* Personal Email */}
              <div className="rounded-lg border border-[#DCE3EA] bg-white p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#516173]">
                    Personal Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.personalEmail}`}
                    className="mt-1.5 block font-mono text-[13px] font-semibold text-[#10243A] hover:text-[#3B82C4] break-all transition-colors"
                  >
                    {PROFILE.personalEmail}
                  </a>
                </div>
                <div className="no-print flex items-center gap-2">
                  <a
                    href={`mailto:${PROFILE.personalEmail}`}
                    className="inline-flex items-center gap-1.5 rounded border border-[#DCE3EA] bg-[#F4F6F8] px-2.5 py-1 text-[12px] font-medium text-[#10243A] hover:border-[#3B82C4]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.personalEmail, 'personal')}
                    className="inline-flex items-center gap-1 rounded border border-[#DCE3EA] bg-white px-2.5 py-1 text-[12px] font-medium text-[#516173] hover:text-[#10243A]"
                  >
                    {copiedField === 'personal' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#173B5E]" />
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
              </div>

              {/* Website */}
              <div className="rounded-lg border border-[#DCE3EA] bg-white p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#516173]">
                    Website
                  </p>
                  <a
                    href={PROFILE.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 block font-mono text-[13px] font-semibold text-[#10243A] hover:text-[#3B82C4] break-all transition-colors"
                  >
                    {PROFILE.websiteLabel}
                  </a>
                </div>
                <div className="no-print">
                  <a
                    href={PROFILE.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded border border-[#DCE3EA] bg-[#F4F6F8] px-2.5 py-1 text-[12px] font-medium text-[#10243A] hover:border-[#3B82C4]"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Visit Site
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-4 text-[12.5px] text-[#516173]">
              Academic &amp; social profiles (LinkedIn, Google Scholar, ORCID) can be added here once verified URLs are supplied.
            </p>
          </section>

          {/* FOOTER */}
          <footer className="border-t border-[#DCE3EA] pt-6 pb-4 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#516173]">
            <p>
              © {new Date().getFullYear()} {PROFILE.name} · M.Tech Thermal Engineering &amp; Energy Systems, IIT Tirupati
            </p>
            <p className="font-mono text-[11px]">
              CFD · FSI · Scientific Machine Learning
            </p>
          </footer>
        </div>
      </main>

      {/* Enlarged Figure Lightbox Modal */}
      <LightboxModal figure={lightboxFigure} onClose={() => setLightboxFigure(null)} />
    </div>
  );
}
