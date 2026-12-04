import { useEffect, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  loadPortfolioContent,
  type PortfolioCertification,
  type PortfolioEducation,
  type PortfolioProfile,
  type PortfolioProject,
  type PortfolioSkill,
} from '@/lib/portfolio';
import { supabase } from '@/lib/supabase';

const navigation = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const fallbackProfile: PortfolioProfile = {
  full_name: 'TCHONG HUI',
  headline: 'Computer Science Undergraduate | Aspiring Software Developer',
  bio: 'I am a Computer Science undergraduate at the University of Technology Sarawak with a strong interest in Web Development and Artificial Intelligence. Through academic projects and practical experience, I have gained exposure to deep learning, machine learning, and web-based application development. I enjoy learning new technologies and building practical solutions to real-world problems.',
  email: 'huitchong06@gmail.com',
  phone: '+60 16 390 5686',
  location: 'Kuching, Sarawak',
  degree: 'Bachelor of Computer Science',
  university: 'University of Technology Sarawak',
  expected_graduation: 2027,
  cgpa: 3.29,
  github_url: null,
  resume_text: null,
};

const skillPresentation = [
  { category: 'Programming', icon: Code2, description: 'Building reliable foundations with', accent: 'blue' },
  { category: 'Web Development', icon: Monitor, description: 'Turning ideas into usable interfaces with', accent: 'cyan' },
  { category: 'AI / Machine Learning', icon: BrainCircuit, description: 'Exploring intelligent systems through', accent: 'green' },
  { category: 'Tools and Technologies', icon: Layers3, description: 'Working efficiently with a practical toolkit', accent: 'amber' },
] as const;

const fallbackSkillItems: PortfolioSkill[] = [
  { category: 'Programming', name: 'Python', sort_order: 1 },
  { category: 'Programming', name: 'Java', sort_order: 2 },
  { category: 'Programming', name: 'C++', sort_order: 3 },
  { category: 'Web Development', name: 'HTML', sort_order: 1 },
  { category: 'Web Development', name: 'CSS', sort_order: 2 },
  { category: 'Web Development', name: 'JavaScript', sort_order: 3 },
  { category: 'AI / Machine Learning', name: 'PyTorch', sort_order: 1 },
  { category: 'AI / Machine Learning', name: 'CNN', sort_order: 2 },
  { category: 'AI / Machine Learning', name: 'MobileNetV2', sort_order: 3 },
  { category: 'Tools and Technologies', name: 'GitHub', sort_order: 1 },
  { category: 'Tools and Technologies', name: 'Visual Studio Code', sort_order: 2 },
  { category: 'Tools and Technologies', name: 'Flask', sort_order: 3 },
  { category: 'Tools and Technologies', name: 'Grad-CAM', sort_order: 4 },
  { category: 'Tools and Technologies', name: 'Mel-Spectrogram', sort_order: 5 },
];

const fallbackProjects: PortfolioProject[] = [
  {
    project_number: '01',
    category: 'Final year project · Deep learning · Web dashboard',
    title: 'RVC Voice Forensic Dashboard',
    description: 'A web-based deep learning forensic dashboard designed to classify real human singing voices and AI-generated RVC singing voices.',
    tags: ['Python', 'PyTorch', 'MobileNetV2', 'CNN', 'Flask', 'Demucs'],
    highlights: ['Binary classification of Real and Fake singing voices', 'Audio preprocessing and Mel-spectrogram generation', 'Audio upload, analysis, and Grad-CAM visualisation'],
    featured: true,
    sort_order: 1,
  },
  {
    project_number: '02',
    category: 'Frontend development · Group project',
    title: 'Educational Website',
    description: 'A group project focused on designing and developing an educational website, with an emphasis on frontend design and user interface.',
    tags: ['JavaScript', 'Node.js', 'HTML', 'CSS'],
    highlights: ['Responsive interface for undergraduate students', 'Frontend-focused learning resource experience', 'Designed and developed as a group project'],
    featured: false,
    sort_order: 2,
  },
];

const fallbackCertifications: PortfolioCertification[] = [
  {
    title: 'Sarawak X Singapore Friendship AI Design Hackathon',
    organiser: 'Makeramai Makerspace',
    date_label: '6 September 2025',
    duration_label: null,
    achievement_label: 'Participant',
    description: 'Participated in an AI Design Hackathon involving creative problem-solving and the exploration of artificial intelligence applications.',
    certificate_url: null,
    image_url: null,
    sort_order: 1,
  },
  {
    title: 'ScienceDirect Virtual Training',
    organiser: 'Virtual Training',
    date_label: 'Date to be added',
    duration_label: null,
    achievement_label: null,
    description: 'Participated in a virtual training session related to academic research and the use of ScienceDirect resources.',
    certificate_url: null,
    image_url: null,
    sort_order: 2,
  },
  {
    title: 'InduTwin Smart Cities B2 CEFR',
    organiser: 'InduTwin Smart Cities initiative',
    date_label: 'October – November 2024',
    duration_label: '20 hours',
    achievement_label: '90% score',
    description: 'Completed a B2 CEFR-related learning programme under the InduTwin Smart Cities initiative.',
    certificate_url: null,
    image_url: null,
    sort_order: 3,
  },
];

const fallbackEducation: PortfolioEducation[] = [
  {
    degree: 'Bachelor of Computer Science',
    institution: 'University of Technology Sarawak (UTS)',
    location: 'Sarawak, Malaysia',
    date_label: 'Expected graduation · 2027',
    result_label: 'Current CGPA · 3.29 / 4.00',
    description: 'Exploring software development, web technologies, artificial intelligence, and machine learning through academic work and practical projects.',
    sort_order: 1,
  },
];

const strengths = [
  'Fluency in English, Malay and Mandarin',
  'Willingness to learn',
  'Responsibility',
  'Self-motivation',
];

const projectDetails: Record<string, string> = {
  'RVC Voice Forensic Dashboard': 'This project brings together audio preprocessing, deep learning classification, and explainable model output in one web-based forensic workflow.',
  'Educational Website': 'This group project focused on frontend design and user interface work for a learning-oriented website using JavaScript, Node.js, HTML, and CSS.',
};

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  light?: boolean;
}

function SectionHeading({ index, eyebrow, title, light = false }: SectionHeadingProps) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      <p className="section-kicker">{index} / {eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

interface ProjectPreviewProps {
  featured: boolean;
}

function ProjectPreview({ featured }: ProjectPreviewProps) {
  const labels = featured ? ['Main dashboard', 'Mel-spectrogram', 'Grad-CAM results'] : ['Homepage layout', 'Learning interface'];
  return (
    <div className={`project-preview${featured ? ' is-featured' : ''}`}>
      <div className="preview-toolbar"><span>SCREENSHOT PLACEHOLDER</span><span>UI / 0{featured ? '1' : '2'}</span></div>
      <div className="preview-panels">
        {labels.map((label, index) => (
          <div className={`preview-panel preview-panel-${index + 1}`} key={label}>
            <span className="preview-panel-icon">{featured ? (index === 0 ? '◫' : index === 1 ? '∿' : '✦') : index === 0 ? '⌂' : '▦'}</span>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface CertificateCardProps {
  certificate: PortfolioCertification;
  onPreview: (certificate: PortfolioCertification) => void;
}

function CertificateCard({ certificate, onPreview }: CertificateCardProps) {
  const hasAsset = Boolean(certificate.image_url || certificate.certificate_url);
  return (
    <article className="certificate-card">
      <div className="certificate-card-top"><span className="certificate-index">0{certificate.sort_order}</span><Award size={21} /></div>
      <div className="certificate-placeholder"><FileText size={23} /><span>{hasAsset ? 'Certificate asset' : 'Certificate image placeholder'}</span></div>
      <div className="certificate-body">
        <h3>{certificate.title}</h3>
        <p>{certificate.description}</p>
        <div className="certificate-meta"><span><CalendarDays size={14} /> {certificate.date_label}</span><span>{certificate.organiser}</span></div>
        {(certificate.duration_label || certificate.achievement_label) && <div className="certificate-tags">{certificate.duration_label && <span>{certificate.duration_label}</span>}{certificate.achievement_label && <span>{certificate.achievement_label}</span>}</div>}
      </div>
      <button className="certificate-link" type="button" onClick={() => onPreview(certificate)} disabled={!hasAsset}>
        {hasAsset ? 'Preview certificate' : 'Certificate file pending'} <ChevronRight size={15} />
      </button>
    </article>
  );
}

function handleResumeDownload(event: MouseEvent<HTMLAnchorElement>, profile: PortfolioProfile): void {
  event.preventDefault();
  const resume = profile.resume_text ?? `${profile.full_name}\n${profile.headline}\n\n${profile.university}\nExpected graduation: ${profile.expected_graduation} | CGPA: ${profile.cgpa.toFixed(2)} / 4.00\n\n${profile.bio}\n\nContact\n${profile.email} | ${profile.location ?? ''}`;
  const blob = new Blob([resume], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Tchong-Hui-Resume.txt';
  link.click();
  URL.revokeObjectURL(url);
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [profile, setProfile] = useState<PortfolioProfile>(fallbackProfile);
  const [skillItems, setSkillItems] = useState<PortfolioSkill[]>(fallbackSkillItems);
  const [projectItems, setProjectItems] = useState<PortfolioProject[]>(fallbackProjects);
  const [certificationItems, setCertificationItems] = useState<PortfolioCertification[]>(fallbackCertifications);
  const [educationItems, setEducationItems] = useState<PortfolioEducation[]>(fallbackEducation);
  const [contentError, setContentError] = useState<string>('');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [contactError, setContactError] = useState<string>('');
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<PortfolioCertification | null>(null);
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({});
  const [activeSection, setActiveSection] = useState<string>('top');

  useEffect(() => {
    void loadPortfolioContent()
      .then((content) => {
        setProfile(content.profile);
        setSkillItems(content.skills);
        setProjectItems(content.projects);
        setCertificationItems(content.certifications);
        setEducationItems(content.education);
      })
      .catch(() => setContentError('Live portfolio content is temporarily unavailable. Showing the saved profile while we reconnect.'));
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        setVisibleSections((current) => {
          const next = { ...current };
          entries.forEach((entry) => {
            if (entry.isIntersecting) next[entry.target.id] = true;
          });
          return next;
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    const activeObserver = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) setActiveSection(visibleEntry.target.id);
      },
      { threshold: 0, rootMargin: '-18% 0px -68% 0px' },
    );
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((section) => revealObserver.observe(section));
    document.querySelectorAll<HTMLElement>('[data-nav-section]').forEach((section) => activeObserver.observe(section));
    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  const skillCards = skillPresentation.map((skill) => ({
    ...skill,
    items: skillItems
      .filter((item) => item.category === skill.category)
      .map((item) => item.name === 'Convolutional Neural Networks' ? 'CNN' : item.name),
  }));
  const projectCards = projectItems.map((project) => ({
    ...project,
    icon: project.featured ? BrainCircuit : Monitor,
    tone: project.featured ? 'featured' : 'standard',
  }));

  const closeMenu = (): void => setIsMenuOpen(false);

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setContactStatus('sending');
    setContactError('');
    try {
      const { error } = await supabase.from('contact_messages').insert({
        name: contactForm.name.trim(),
        email: contactForm.email.trim(),
        message: contactForm.message.trim(),
      });
      if (error) throw error;
      setContactForm({ name: '', email: '', message: '' });
      setContactStatus('success');
    } catch {
      setContactStatus('error');
      setContactError('Your message could not be sent right now. Please email me directly instead.');
    }
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Tchong Hui home">
          <span className="brand-mark">TH</span>
          <span className="brand-name">tchong<span>hui</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)}>
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`site-nav${isMenuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => <a className={activeSection === item.href.slice(1) ? 'is-active' : undefined} key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s connect <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-pad" data-nav-section id="top" aria-labelledby="hero-title">
          <div className="hero-grid page-width">
            <div className="hero-copy">
              <p className="eyebrow hero-entry hero-entry-1"><span className="eyebrow-dot" /> Available for internship · March — August 2027</p>
              <h1 className="hero-entry hero-entry-2" id="hero-title">Hi, I&apos;m <span>{profile.full_name.toUpperCase()}.</span></h1>
              <p className="hero-role hero-entry hero-entry-3">{profile.headline}</p>
              <p className="hero-intro hero-entry hero-entry-4">{profile.bio}</p>
              <div className="hero-actions hero-entry hero-entry-5">
                <a className="button button-primary" href="#projects">View my projects <ArrowDownRight size={17} /></a>
                <a className="button button-ghost" href="#resume" onClick={(event) => handleResumeDownload(event, profile)}>Download resume <Download size={16} /></a>
                {profile.github_url ? <a className="button button-outline" href={profile.github_url} target="_blank" rel="noreferrer">Visit GitHub <Github size={16} /></a> : <button className="button button-outline button-disabled" type="button" disabled>GitHub URL pending <Github size={16} /></button>}
              </div>
              <div className="hero-meta hero-entry hero-entry-6"><a href={`mailto:${profile.email}`}><Mail size={15} /> {profile.email}</a><span><MapPin size={15} /> {profile.location}</span></div>
            </div>
            <div className="hero-visual hero-entry hero-entry-visual" aria-label="Developer-themed profile placeholder">
              <div className="visual-grid" /><div className="visual-orbit visual-orbit-one" /><div className="visual-orbit visual-orbit-two" />
              <div className="profile-card"><div className="profile-card-top"><span>PROFILE / 2026</span><Sparkles size={15} /></div><div className="portrait-placeholder"><div className="portrait-halo" /><div className="portrait-initials">TH</div><div className="portrait-spark portrait-spark-one" /><div className="portrait-spark portrait-spark-two" /></div><div className="profile-card-bottom"><div><strong>{profile.full_name}</strong><span>CS undergraduate</span></div><span className="status-badge"><span /> Available</span></div></div>
              <div className="floating-note note-one"><span>01</span><strong>Curious mind</strong></div><div className="floating-note note-two"><span>02</span><strong>Always learning</strong></div>
            </div>
          </div>
          <a className="scroll-cue hero-entry hero-entry-7" href="#about"><span>Scroll to explore</span><ArrowDownRight size={16} /></a>
          {contentError && <p className="content-notice page-width">{contentError}</p>}
        </section>

        <section id="about" className={`section-pad light-section reveal-section${visibleSections.about ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="about-title">
          <div className="page-width about-grid"><SectionHeading index="01" eyebrow="About me" title={<>A builder with a <em>curious</em> mindset.</>} /><div className="about-content"><p className="lead-copy">I am currently pursuing a Bachelor of Computer Science at {profile.university}, with an expected graduation year of {profile.expected_graduation}.</p><p>My academic journey has allowed me to explore different areas of computing, particularly software development, web technologies, and artificial intelligence.</p><p>Through my Final Year Project, I have gained practical experience in implementing deep learning models and integrating machine learning functionality into a web-based application. I am continuously improving my technical skills and looking forward to gaining real-world industry experience through an internship opportunity.</p><div className="about-facts"><div className="fact"><GraduationCap size={18} /><div><span>Programme</span><strong>{profile.degree}</strong></div></div><div className="fact"><MapPin size={18} /><div><span>University</span><strong>{profile.university}</strong></div></div><div className="fact"><CalendarDays size={18} /><div><span>Graduation</span><strong>{profile.expected_graduation}</strong></div></div><div className="fact"><Award size={18} /><div><span>Current CGPA</span><strong>{profile.cgpa.toFixed(2)} / 4.00</strong></div></div></div><div className="strengths-row">{strengths.map((strength) => <span key={strength}><Check size={13} /> {strength}</span>)}</div></div></div>
        </section>

        <section id="skills" className={`section-pad navy-section reveal-section${visibleSections.skills ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="skills-title">
          <div className="page-width"><SectionHeading index="02" eyebrow="Technical skills" title={<>Skills that turn ideas<br /><em>into working products.</em></>} light /><div className="skills-grid">{skillCards.map((skill) => { const Icon = skill.icon; return <article className={`skill-card skill-${skill.accent}`} key={skill.category}><div className="skill-icon"><Icon size={21} /></div><h3>{skill.category}</h3><p>{skill.description}</p><div className="skill-tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div></article>; })}</div></div>
        </section>

        <section id="projects" className={`section-pad light-section projects-section reveal-section${visibleSections.projects ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="projects-title">
          <div className="page-width"><div className="projects-header"><SectionHeading index="03" eyebrow="Featured projects" title={<>Projects with <em>purpose.</em></>} /><p className="projects-summary">Academic work where research, design, and implementation meet. Project visuals remain clearly marked placeholders until real screenshots are supplied.</p></div><div className="projects-list">{projectCards.map((project) => { const Icon = project.icon; const isExpanded = expandedProject === project.title; return <article className={`project-card ${project.tone}`} key={project.title}><div className="project-number">{project.project_number}</div><div className="project-main"><ProjectPreview featured={project.featured} /><div className="project-topline"><span>{project.category}</span><Icon size={22} /></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{isExpanded && <div className="project-details-expanded"><span>Project details</span><p>{projectDetails[project.title]}</p></div>}</div><div className="project-features"><span className="features-label">Key features</span><ul>{project.highlights.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}</ul><p className="project-note">{project.featured ? 'Final year project' : 'Group project · frontend focus'}</p></div><div className="project-actions"><button className="project-link project-link-muted" type="button" onClick={() => setExpandedProject(isExpanded ? null : project.title)}>{isExpanded ? 'Hide details' : 'View project details'} <ArrowUpRight size={16} /></button><button className="project-link project-link-muted" type="button" disabled>GitHub URL pending <ExternalLink size={15} /></button></div></article>; })}</div></div>
        </section>

        <section id="certifications" className={`section-pad certification-section reveal-section${visibleSections.certifications ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="certifications-title">
          <div className="page-width"><div className="projects-header"><SectionHeading index="04" eyebrow="Certifications & achievements" title={<>Proof of a <em>learning habit.</em></>} /><p className="projects-summary">Training, participation, and academic development collected along the way.</p></div><div className="certifications-grid">{certificationItems.map((certificate) => <CertificateCard key={certificate.title} certificate={certificate} onPreview={setSelectedCertificate} />)}</div></div>
        </section>

        <section id="education" className={`section-pad experience-section reveal-section${visibleSections.education ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="education-title">
          <div className="page-width experience-grid"><div><SectionHeading index="05" eyebrow="Education" title={<>Grounded in <em>fundamentals.</em></>} /><p className="section-description">A growing foundation in computing, strengthened through practical projects and continuous exploration.</p></div><div className="timeline">{educationItems.map((education) => <article className="timeline-item" key={`${education.degree}-${education.institution}`}><div className="timeline-marker"><GraduationCap size={16} /></div><div className="timeline-content"><div className="timeline-meta"><span>{education.date_label}</span><span>{education.location}</span></div><h3>{education.degree}</h3><p className="timeline-institution">{education.institution}</p><p>{education.description}</p>{education.result_label && <span className="education-result">{education.result_label}</span>}</div></article>)}<article className="timeline-item"><div className="timeline-marker"><BriefcaseBusiness size={16} /></div><div className="timeline-content"><div className="timeline-meta"><span>Availability</span><span>March — August 2027</span></div><h3>Open to internship opportunities</h3><p>Especially interested in software development, web development, artificial intelligence, machine learning, and software quality testing.</p></div></article></div></div>
        </section>

        <section id="contact" className={`contact-section section-pad reveal-section${visibleSections.contact ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="contact-title"><div className="page-width contact-inner"><div className="contact-copy"><p className="section-kicker">06 / Let&apos;s connect</p><h2 id="contact-title">Ready to learn,<br /><em>build, and contribute.</em></h2><p>I am currently looking for internship opportunities where I can apply my technical knowledge, gain practical industry experience, and continue developing my skills.</p><div className="contact-details contact-details-inline"><a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a><span><Phone size={16} /> {profile.phone}</span></div></div><div className="contact-actions"><form className="contact-form" onSubmit={handleContactSubmit}><label htmlFor="contact-name">Your name</label><input id="contact-name" type="text" value={contactForm.name} onChange={(event) => setContactForm({ ...contactForm, name: event.target.value })} required maxLength={120} /><label htmlFor="contact-email">Email address</label><input id="contact-email" type="email" value={contactForm.email} onChange={(event) => setContactForm({ ...contactForm, email: event.target.value })} required maxLength={254} /><label htmlFor="contact-message">Message</label><textarea id="contact-message" value={contactForm.message} onChange={(event) => setContactForm({ ...contactForm, message: event.target.value })} required maxLength={4000} rows={4} /><button className="button button-light" type="submit" disabled={contactStatus === 'sending'}>{contactStatus === 'sending' ? 'Sending message…' : 'Send message'} <ArrowUpRight size={17} /></button>{contactStatus === 'success' && <p className="form-success">Thanks — your message has been sent.</p>}{contactError && <p className="form-error">{contactError}</p>}</form></div></div></section>
      </main>

      <footer className="site-footer"><div className="page-width footer-inner"><span>© 2026 {profile.full_name}</span><div className="footer-links"><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div><a href="#top">Back to top <ArrowUpRight size={14} /></a></div></footer>

      {selectedCertificate && <div className="certificate-modal-backdrop" role="presentation" onClick={() => setSelectedCertificate(null)}><div className="certificate-modal" role="dialog" aria-modal="true" aria-label={`${selectedCertificate.title} preview`} onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" aria-label="Close certificate preview" onClick={() => setSelectedCertificate(null)}><X size={18} /></button>{selectedCertificate.image_url ? <img src={selectedCertificate.image_url} alt={`${selectedCertificate.title} certificate`} /> : <iframe src={selectedCertificate.certificate_url ?? ''} title={`${selectedCertificate.title} certificate`} />}</div></div>}
    </div>
  );
}

export default App;
