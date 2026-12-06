import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BrainCircuit,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Sparkles,
  X,
} from 'lucide-react';
import {
  type PortfolioCertification,
  type PortfolioEducation,
  type PortfolioProfile,
  type PortfolioProject,
  type PortfolioSkill,
} from '@/lib/portfolio';

const navigation = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
];

const fallbackProfile: PortfolioProfile = {
  full_name: 'TCHONG HUI',
  headline: 'Computer Science Undergraduate',
  bio: 'A curious CS student who loves building things for the web and experimenting with machine learning. Always excited to learn, build, and solve real problems.',
  email: 'huitchong06@gmail.com',
  phone: '+60 16 390 5686',
  location: 'Kuching, Sarawak',
  degree: 'Bachelor of Computer Science',
  university: 'University of Technology Sarawak',
  expected_graduation: 2027,
  github_url: 'https://github.com/TchongHui',
  resume_text: null,
};

const skillPresentation = [
  { category: 'Programming', icon: Code2, description: 'Core languages for solving problems and building logic.', accent: 'blue' },
  { category: 'Web Development', icon: Monitor, description: 'Designing responsive, accessible experiences for the web.', accent: 'cyan' },
  { category: 'AI / Machine Learning', icon: BrainCircuit, description: 'Applying machine learning to ideas with real-world impact.', accent: 'green' },
  { category: 'Tools and Technologies', icon: Layers3, description: 'Building, testing, and iterating with a practical toolkit.', accent: 'amber' },
] as const;

const fallbackSkillItems: PortfolioSkill[] = [
  { category: 'Programming', name: 'Python', sort_order: 1 },
  { category: 'Programming', name: 'Java', sort_order: 2 },
  { category: 'Programming', name: 'C++', sort_order: 3 },
  { category: 'Web Development', name: 'HTML', sort_order: 1 },
  { category: 'Web Development', name: 'CSS', sort_order: 2 },
  { category: 'Web Development', name: 'JavaScript', sort_order: 3 },
  { category: 'Web Development', name: 'React', sort_order: 4 },
  { category: 'AI / Machine Learning', name: 'PyTorch', sort_order: 1 },
  { category: 'AI / Machine Learning', name: 'CNN', sort_order: 2 },
  { category: 'AI / Machine Learning', name: 'MobileNetV2', sort_order: 3 },
  { category: 'AI / Machine Learning', name: 'ResNet18', sort_order: 4 },
  { category: 'AI / Machine Learning', name: 'VGG16', sort_order: 5 },
  { category: 'AI / Machine Learning', name: 'Grad-CAM', sort_order: 6 },
  { category: 'AI / Machine Learning', name: 'Mel-Spectrogram', sort_order: 7 },
  { category: 'Tools and Technologies', name: 'GitHub', sort_order: 1 },
  { category: 'Tools and Technologies', name: 'Visual Studio Code', sort_order: 2 },
  { category: 'Tools and Technologies', name: 'Flask', sort_order: 3 },
];

const fallbackProjects: PortfolioProject[] = [
  {
    project_number: '01',
    category: 'Final Year Project | Research & Development | AI / Machine Learning',
    title: 'RVC Voice Forensic Dashboard',
    description: 'Conducted research and implemented a deep learning-based system to distinguish between authentic human singing voices and AI-generated RVC singing voices.',
    tags: ['Python', 'PyTorch', 'CNN', 'MobileNetV2', 'ResNet18', 'Flask', 'Demucs', 'Grad-CAM'],
    highlights: ['Real and AI-generated singing voice datasets', 'CNN model experiments using ResNet18 and MobileNetV2', 'Flask audio-analysis dashboard with Grad-CAM visualisation'],
    featured: true,
    sort_order: 1,
  },
  {
    project_number: '02',
    category: 'Frontend development · Group project',
    title: 'Educational Website',
    description: 'A group project involving the design and implementation of a complete educational website for undergraduate students, with my main responsibility focused on frontend design and user interface.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    highlights: ['Educational website for undergraduate students', 'Frontend design, page layouts, and visual presentation', 'User interface implemented with HTML, CSS, and JavaScript'],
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
    image_url: '/images/AIHackathon.png',
    sort_order: 1,
  },
  {
    title: 'ScienceDirect Virtual Training',
    organiser: 'Virtual Training',
    date_label: '23 July 2026',
    duration_label: null,
    achievement_label: null,
    description: 'Participated in a virtual training session related to academic research and the use of ScienceDirect resources.',
    certificate_url: null,
    image_url: '/images/ScienceDirectTraining.png',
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
    image_url: '/images/InduTwinTraining.png',
    sort_order: 3,
  },
];

const fallbackEducation: PortfolioEducation[] = [
  {
    degree: 'Bachelor of Computer Science',
    institution: 'University of Technology Sarawak',
    location: 'Sibu, Sarawak',
    date_label: '2024 — Present',
    result_label: 'Currently enrolled · Expected graduation 2027',
    description: 'Exploring software development, web technologies, artificial intelligence, and machine learning through academic work and practical projects.',
    sort_order: 1,
  },
  {
    degree: 'Foundation in Art',
    institution: 'University of Technology Sarawak',
    location: 'Sibu, Sarawak',
    date_label: '2022 — 2023',
    result_label: null,
    description: 'Gained core foundational knowledge in computing concepts and introductory programming, establishing an early interest and smooth pathway into the Bachelor of Computer Science.',
    sort_order: 2,
  },
];

const strengths = [
  'Fluency in English, Malay and Mandarin',
  'Willingness to learn',
  'Responsibility',
  'Self-motivation',
];

const aboutTabs = [
  { id: 'overview', index: '01', label: 'Overview' },
  { id: 'focus', index: '02', label: 'Focus areas' },
  { id: 'strengths', index: '03', label: 'Strengths' },
] as const;

type AboutTabId = (typeof aboutTabs)[number]['id'];

const aboutFocusAreas = [
  { icon: Monitor, title: 'Web development', description: 'Building thoughtful, responsive experiences for the web.' },
  { icon: BrainCircuit, title: 'Artificial intelligence', description: 'Exploring machine learning through hands-on projects.' },
  { icon: Code2, title: 'Software development', description: 'Turning ideas into practical tools that solve real problems.' },
];

const projectDetails: Record<string, string> = {
  'RVC Voice Forensic Dashboard': 'The dashboard combines prepared voice datasets, PyTorch model experiments, a Flask audio-analysis workflow, and Grad-CAM explanations in one forensic interface.',
  'Educational Website': 'Contributed to the frontend design of the educational website, focusing on page layouts, visual presentation, and user interface using HTML, CSS, and JavaScript.',
};

const projectInvolvement = [
  { title: 'Research & Dataset Preparation', description: 'Prepared real and AI-generated singing voice datasets for model training.' },
  { title: 'Deep Learning', description: 'Implemented and tested CNN models, including ResNet18 and MobileNetV2, using PyTorch.' },
  { title: 'Web Development', description: 'Built a Flask-based dashboard for users to upload and analyse singing audio.' },
  { title: 'Model Visualisation', description: 'Used Grad-CAM to highlight audio features influencing model predictions.' },
];

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  light?: boolean;
  titleId?: string;
}

function SectionHeading({ index, eyebrow, title, light = false, titleId }: SectionHeadingProps) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      <p className="section-kicker">{index} / {eyebrow}</p>
      <h2 id={titleId}>{title}</h2>
    </div>
  );
}

interface ProjectPreviewProps {
  featured: boolean;
}

function ProjectPreview({ featured }: ProjectPreviewProps) {
  if (!featured) {
    return (
      <div className="project-gallery" role="group" aria-label="Educational website screenshots">
        <figure className="project-gallery-item">
          <img src="/images/educational-website-homepage.png" alt="EduBook educational website homepage with university life resources and new arrivals." loading="lazy" />
          <figcaption>Homepage</figcaption>
        </figure>
        <figure className="project-gallery-item">
          <img src="/images/educational-website-bookstore.png" alt="EduBook bookstore page with textbook categories and student offers." loading="lazy" />
          <figcaption>Bookstore</figcaption>
        </figure>
      </div>
    );
  }

  return (
    <div
      aria-label="RVC Voice Forensic Dashboard. Showing the real human result; hover to view the fake result."
      className="project-preview is-featured project-preview-featured"
      role="img"
    >
      <div className="preview-toolbar">
        <span>SCREENSHOT PREVIEW</span>
        <span className="preview-result-status">
          <span className="preview-result-status-human">REAL / AUTHENTIC</span>
          <span className="preview-result-status-fake">FAKE / AI-GENERATED</span>
        </span>
      </div>
      <div className="preview-result-stage" aria-hidden="true">
        <img className="preview-result-image preview-result-image-human" src="/images/rvc-real-human-dashboard.png" alt="" />
        <img className="preview-result-image preview-result-image-fake" src="/images/rvc-fake-result-dashboard.png" alt="" />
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
      <div className={`certificate-placeholder${certificate.image_url ? ' has-image' : ''}`}>
        {certificate.image_url
          ? <img src={certificate.image_url} alt={`${certificate.title} certificate`} loading="lazy" />
          : <><FileText size={23} /><span>{certificate.certificate_url ? 'Certificate document' : 'Certificate image placeholder'}</span></>}
      </div>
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
  const resume = profile.resume_text ?? `${profile.full_name}\n${profile.headline}\n\n${profile.university}\nExpected graduation: ${profile.expected_graduation}\n\n${profile.bio}\n\nContact\n${profile.email} | ${profile.location ?? ''}`;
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
  const profile = fallbackProfile;
  const skillItems = fallbackSkillItems;
  const projectItems = fallbackProjects;
  const certificationItems = fallbackCertifications;
  const educationItems = fallbackEducation;
  const [activeAboutTab, setActiveAboutTab] = useState<AboutTabId>('overview');
  const aboutTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const skillsCylinderRef = useRef<HTMLDivElement | null>(null);
  const [skillsCylinderRadius, setSkillsCylinderRadius] = useState<number>(
    140 / Math.tan(Math.PI / fallbackSkillItems.length),
  );
  const [skillRotationStep, setSkillRotationStep] = useState<number>(0);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<PortfolioCertification | null>(null);
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({});
  const [activeSection, setActiveSection] = useState<string>('top');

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
  const totalSkillCount = skillCards.reduce((total, skill) => total + skill.items.length, 0);
  const cylinderSkillCards = skillCards.flatMap(({ category, icon, description, accent, items }) =>
    items.map((name) => ({ category, icon, description, accent, name })),
  );
  const activeSkillIndex = ((skillRotationStep % cylinderSkillCards.length) + cylinderSkillCards.length) % cylinderSkillCards.length;
  const rotateSkillTo = (targetIndex: number): void => {
    setSkillRotationStep((currentStep) => {
      const currentIndex = ((currentStep % cylinderSkillCards.length) + cylinderSkillCards.length) % cylinderSkillCards.length;
      const forwardSteps = (targetIndex - currentIndex + cylinderSkillCards.length) % cylinderSkillCards.length;
      const shortestSteps = forwardSteps > cylinderSkillCards.length / 2 ? forwardSteps - cylinderSkillCards.length : forwardSteps;
      return currentStep + shortestSteps;
    });
  };
  const moveSkillFocus = (direction: number): void => {
    setSkillRotationStep((current) => current + direction);
  };

  useEffect(() => {
    const scene = skillsCylinderRef.current;
    const firstPanel = scene?.querySelector<HTMLElement>('.skills-cylinder-panel');
    if (!scene || !firstPanel) return;

    const updateRadius = (): void => {
      const panelWidth = firstPanel.offsetWidth;
      const panelCount = scene.querySelectorAll('.skills-cylinder-panel').length;
      if (panelWidth === 0 || panelCount < 2) return;

      const radius = panelWidth / (2 * Math.tan(Math.PI / panelCount));
      setSkillsCylinderRadius((currentRadius) => (
        Math.abs(currentRadius - radius) < 0.5 ? currentRadius : radius
      ));
    };
    const resizeObserver = new ResizeObserver(updateRadius);
    resizeObserver.observe(firstPanel);
    updateRadius();

    return () => resizeObserver.disconnect();
  }, [cylinderSkillCards.length]);
  const projectCards = projectItems.map((project) => ({
    ...project,
    icon: project.featured ? BrainCircuit : Monitor,
    tone: project.featured ? 'featured' : 'standard',
  }));

  const closeMenu = (): void => setIsMenuOpen(false);

  const handleAboutTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, currentIndex: number): void => {
    let nextIndex: number;
    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (currentIndex + 1) % aboutTabs.length;
        break;
      case 'ArrowLeft':
        nextIndex = (currentIndex - 1 + aboutTabs.length) % aboutTabs.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = aboutTabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveAboutTab(aboutTabs[nextIndex].id);
    aboutTabRefs.current[nextIndex]?.focus();
  };

  const handleProfileCardPointerMove = (event: ReactPointerEvent<HTMLDivElement>): void => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const pointerX = (event.clientX - bounds.left) / bounds.width;
    const pointerY = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - pointerY) * 14}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(pointerX - 0.5) * 14}deg`);
    event.currentTarget.style.setProperty('--tilt-scale', '1.035');
  };

  const resetProfileCardTilt = (event: ReactPointerEvent<HTMLDivElement>): void => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
    event.currentTarget.style.setProperty('--tilt-scale', '1');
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
            <div className="hero-visual hero-entry hero-entry-visual" aria-label="3D profile avatar card">
              <div className="visual-grid" /><div className="visual-orbit visual-orbit-one" /><div className="visual-orbit visual-orbit-two" />
              <div className="profile-card" onPointerMove={handleProfileCardPointerMove} onPointerLeave={resetProfileCardTilt} onPointerCancel={resetProfileCardTilt}>
                <div className="profile-card-top"><span>PROFILE / 2026</span><Sparkles size={15} /></div>
                <div className="portrait-placeholder">
                  <img src="/images/Firefly.png" alt={`3D avatar of ${profile.full_name}`} />
                  <div className="portrait-spark portrait-spark-one" /><div className="portrait-spark portrait-spark-two" />
                </div>
                <div className="profile-card-bottom"><div><strong>{profile.full_name}</strong><span>CS undergraduate</span></div><span className="status-badge"><span /> Available</span></div>
              </div>
              <div className="floating-note note-one"><span>01</span><strong>Curious mind</strong></div><div className="floating-note note-two"><span>02</span><strong>Always learning</strong></div>
            </div>
          </div>
          <a className="scroll-cue hero-entry hero-entry-7" href="#about"><span>Scroll to explore</span><ArrowDownRight size={16} /></a>
        </section>

        <section id="about" className={`section-pad light-section about-section reveal-section${visibleSections.about ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="about-title">
          <div className="page-width about-shell">
            <SectionHeading index="01" eyebrow="About me" title={<>A builder with a <em>curious</em> mindset.</>} />
            <div className="about-interface">
              <div className="about-tabs" role="tablist" aria-label="About me topics">
                {aboutTabs.map((tab, index) => (
                  <button
                    aria-controls="about-tabpanel"
                    aria-selected={activeAboutTab === tab.id}
                    className={`about-tab${activeAboutTab === tab.id ? ' is-active' : ''}`}
                    id={`about-tab-${tab.id}`}
                    key={tab.id}
                    onClick={() => setActiveAboutTab(tab.id)}
                    onKeyDown={(event) => handleAboutTabKeyDown(event, index)}
                    ref={(element) => { aboutTabRefs.current[index] = element; }}
                    role="tab"
                    tabIndex={activeAboutTab === tab.id ? 0 : -1}
                    type="button"
                  >
                    <span className="about-tab-index">{tab.index}</span>{tab.label}
                  </button>
                ))}
              </div>
              <div
                aria-labelledby={`about-tab-${activeAboutTab}`}
                className="about-panel"
                id="about-tabpanel"
                key={activeAboutTab}
                role="tabpanel"
                tabIndex={0}
              >
                {activeAboutTab === 'overview' && (
                  <div className="about-panel-layout">
                    <div className="about-panel-copy">
                      <p className="about-panel-kicker"><Sparkles size={14} /> PROFILE / 01</p>
                      <h3>Who Am I</h3>
                      <p className="about-panel-lead">I am pursuing a Bachelor of Computer Science at {profile.university}, with graduation expected in {profile.expected_graduation}.</p>
                      <p>Through my academic projects, I have gained hands-on experience in applying programming and technical concepts to practical tasks. I enjoy learning new technologies, solving problems, and turning ideas into working solutions.</p>
                        <p>Currently, I am working on my Final Year Project, which involves implementing deep learning models for a RVC voice detection forensic dashboard.</p>
                    </div>
                    <div className="about-profile-facts">
                      <div className="about-fact"><GraduationCap size={19} /><div><span>Programme</span><strong>{profile.degree}</strong></div></div>
                      <div className="about-fact"><MapPin size={19} /><div><span>Based in</span><strong>{profile.location}</strong></div></div>
                      <div className="about-fact"><CalendarDays size={19} /><div><span>Graduation</span><strong>{profile.expected_graduation}</strong></div></div>
                    </div>
                  </div>
                )}
                {activeAboutTab === 'focus' && (
                  <div className="about-focus-panel">
                    <div className="about-panel-copy">
                      <p className="about-panel-kicker"><Code2 size={14} /> FOCUS / 02</p>
                      <h3>Areas I am excited to explore.</h3>
                      <p>From creating web experiences to experimenting with intelligent systems, I am motivated by projects that combine curiosity with practical impact.</p>
                    </div>
                    <div className="about-focus-grid">
                      {aboutFocusAreas.map(({ icon: Icon, title, description }) => (
                        <article className="about-focus-card" key={title}>
                          <Icon size={20} />
                          <h4>{title}</h4>
                          <p>{description}</p>
                        </article>
                      ))}
                    </div>
                    <div className="about-project-note"><BrainCircuit size={17} /><span>Currently applying deep learning to a voice forensics dashboard as my final year project.</span></div>
                  </div>
                )}
                {activeAboutTab === 'strengths' && (
                  <div className="about-strength-panel">
                    <div className="about-panel-copy">
                      <p className="about-panel-kicker"><Check size={14} /> APPROACH / 03</p>
                      <h3>How I learn and work.</h3>
                      <p>I value steady growth, clear communication, and taking ownership of the work in front of me.</p>
                    </div>
                    <ul className="about-strength-list">
                      {strengths.map((strength, index) => (
                        <li className="about-strength-item" key={strength}>
                          <span className="about-strength-index">0{index + 1}</span>
                          <span>{strength}</span>
                          <Check size={16} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className={`section-pad navy-section reveal-section${visibleSections.skills ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="skills-title">
          <div className="page-width">
            <SectionHeading index="02" eyebrow="Technical skills" title={<>Skills that turn ideas<br /><em>into working products.</em></>} light />
            <p className="skills-cylinder-intro">A living map of the tools and disciplines I use to turn curiosity into practical work.</p>
            <div
              aria-label={`Interactive 3D cylinder carousel of ${cylinderSkillCards.length} technical skills`}
              className="skills-cylinder-stage"
              ref={skillsCylinderRef}
              role="region"
            >
              <div className="skills-cylinder-track" aria-hidden="true">
                <span />
                <span />
              </div>
              <div
                className="skills-cylinder-wheel"
                style={{
                  transform: `translateZ(-${skillsCylinderRadius}px) rotateY(${-skillRotationStep * (360 / cylinderSkillCards.length)}deg)`,
                }}
              >
                <ul className="skills-cylinder-panels" aria-label="Technical skills">
                  {cylinderSkillCards.map((skill, index) => {
                    const Icon = skill.icon;
                    const panelAngle = index * (360 / cylinderSkillCards.length);
                    return (
                      <li
                        aria-hidden={activeSkillIndex !== index}
                        className={`skills-cylinder-panel${activeSkillIndex === index ? ' is-focused' : ''}`}
                        key={`${skill.category}-${skill.name}`}
                        style={{
                          transform: `translate(-50%, -50%) rotateY(${panelAngle}deg) translateZ(${skillsCylinderRadius}px)`,
                        }}
                      >
                        <article
                          aria-label={`${skill.name}, ${skill.category}. Select to rotate to the front.`}
                          aria-pressed={activeSkillIndex === index}
                          className={`skills-cylinder-card orbit-card-${skill.accent}`}
                          onClick={() => rotateSkillTo(index)}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              rotateSkillTo(index);
                            }
                          }}
                          role="button"
                          tabIndex={activeSkillIndex === index ? 0 : -1}
                        >
                          <div className="skills-cylinder-card-top">
                            <span>SKILL / {String(index + 1).padStart(2, '0')}</span>
                            <Icon size={19} />
                          </div>
                          <h3>{skill.name}</h3>
                          <p>{skill.description}</p>
                          <div className="skills-cylinder-card-footer">
                            <span>{skill.category}</span>
                            {activeSkillIndex === index && <span className="skills-cylinder-focus">IN FOCUS</span>}
                          </div>
                        </article>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
            <div className="skills-cylinder-controls" aria-label="Skill carousel navigation" role="group">
              <button className="skills-cylinder-arrow" type="button" aria-label="Previous skill" onClick={() => moveSkillFocus(-1)}>
                <ChevronLeft size={18} />
              </button>
              <div className="skills-cylinder-selection" aria-live="polite">
                <span>{String(activeSkillIndex + 1).padStart(2, '0')} / {String(cylinderSkillCards.length).padStart(2, '0')}</span>
                <strong>{cylinderSkillCards[activeSkillIndex].name}</strong>
                <small>{cylinderSkillCards[activeSkillIndex].category}</small>
              </div>
              <div className="skills-cylinder-pagination" role="group" aria-label="Choose a skill">
                {cylinderSkillCards.map((skill, index) => (
                  <button
                    aria-label={`Show ${skill.name} (${skill.category})`}
                    aria-pressed={activeSkillIndex === index}
                    className={activeSkillIndex === index ? 'is-active' : undefined}
                    key={`${skill.category}-${skill.name}`}
                    onClick={() => rotateSkillTo(index)}
                    title={skill.name}
                    type="button"
                  />
                ))}
              </div>
              <button className="skills-cylinder-arrow" type="button" aria-label="Next skill" onClick={() => moveSkillFocus(1)}>
                <ChevronRight size={18} />
              </button>
            </div>
            <p className="skills-cylinder-hint">Select a visible panel or use the controls to rotate the cylinder.</p>
            <p className="skills-cylinder-total">{totalSkillCount} skills · {skillCards.length} disciplines</p>
          </div>
        </section>

        <section id="projects" className={`section-pad light-section projects-section reveal-section${visibleSections.projects ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="projects-title">
          <div className="page-width">
            <div className="projects-header">
              <SectionHeading index="03" eyebrow="Featured projects" title={<>Projects with <em>purpose.</em></>} />
              <p className="projects-summary">Academic work where research, design, and implementation meet. Explore the research, models, and tools behind each project.</p>
            </div>
            <div className="projects-list">
              {projectCards.map((project) => {
                const Icon = project.icon;
                const isExpanded = expandedProject === project.title;
                const projectActions = (
                  <div className="project-actions">
                    <button className="project-link project-link-muted" type="button" onClick={() => setExpandedProject(isExpanded ? null : project.title)}>
                      {isExpanded ? 'Hide details' : 'View project details'} <ArrowUpRight size={16} />
                    </button>
                    <button className="project-link project-link-muted" type="button" disabled>
                      GitHub URL pending <ExternalLink size={15} />
                    </button>
                  </div>
                );
                return (
                  <article className={`project-card ${project.tone}`} key={project.title}>
                    <div className="project-number">{project.project_number}</div>
                    <div className="project-main">
                      <div className="project-topline"><span>{project.category}</span><Icon size={22} /></div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="project-tags">
                        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                      {!project.featured && <ProjectPreview featured={false} />}
                      {project.featured && <ProjectPreview featured />}
                    </div>
                    <div className="project-features">
                      {isExpanded && (
                        <div className="project-details-expanded">
                          <span>Project details</span>
                          <p>{projectDetails[project.title]}</p>
                        </div>
                      )}
                      <span className="features-label">{project.featured ? 'The project involved' : 'Key features'}</span>
                      <ul>
                        {project.featured
                          ? projectInvolvement.map(({ title, description }) => (
                            <li key={title}><Check size={15} /><span><strong>{title}:</strong> {description}</span></li>
                          ))
                          : project.highlights.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}
                      </ul>
                      {!project.featured && <p className="project-note">Group project · frontend focus</p>}
                      {projectActions}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="certifications" className={`section-pad certification-section reveal-section${visibleSections.certifications ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="certifications-title">
          <div className="page-width"><div className="projects-header"><SectionHeading index="04" eyebrow="Certifications & achievements" title={<>Proof of a <em>learning habit.</em></>} /><p className="projects-summary">Training, participation, and academic development collected along the way.</p></div><div className="certifications-grid">{certificationItems.map((certificate) => <CertificateCard key={certificate.title} certificate={certificate} onPreview={setSelectedCertificate} />)}</div></div>
        </section>

        <section id="education" className={`section-pad experience-section reveal-section${visibleSections.education ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="education-title">
          <div className="page-width education-layout">
            <div className="education-intro">
              <SectionHeading index="05" eyebrow="Education" titleId="education-title" title={<>From foundational studies<br /><em>to computer science.</em></>} />
              <p className="section-description">My academic journey at the University of Technology Sarawak began with a foundation year and continues through a Bachelor of Computer Science.</p>
            </div>
            <ol className="education-timeline" aria-label="Education history">
              {educationItems.map((education, index) => (
                <li className={`education-entry${index === 0 ? ' is-current' : ''}`} key={`${education.degree}-${education.institution}`}>
                  <span className="education-marker" aria-hidden="true"><GraduationCap size={19} /></span>
                  <article className="education-card">
                    <div className="education-card-top">
                      <span className="education-date"><CalendarDays size={14} /> {education.date_label}</span>
                      {education.result_label && <span className="education-result">{education.result_label}</span>}
                    </div>
                    <h3>{education.degree}</h3>
                    <div className="education-institution">
                      <img className="education-logo" src="/images/UTSlogo.png" alt="" aria-hidden="true" loading="lazy" />
                      <strong>{education.institution}</strong>
                      {education.location && <span><MapPin size={14} /> {education.location}</span>}
                    </div>
                    {education.description && <p>{education.description}</p>}
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className={`contact-section section-pad reveal-section${visibleSections.contact ? ' is-visible' : ''}`} data-nav-section data-reveal aria-labelledby="contact-title">
          <div className="page-width contact-inner">
            <div className="contact-copy">
              <p className="section-kicker">06 / Let&apos;s connect</p>
              <p className="contact-status eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> SEEKING INTERNSHIP · MARCH — AUGUST 2027</p>
              <h2 id="contact-title">Ready to learn,<br /><em>build, and contribute.</em></h2>
              <p>I am currently looking for <strong className="contact-opportunity-highlight">internship opportunities</strong> where I can apply my technical knowledge, gain practical industry experience, and continue developing my skills.</p>
              <ul className="contact-intents" aria-label="Internship interests">
                <li>Software Development</li>
                <li>Web Development</li>
                <li>AI / ML</li>
              </ul>
            </div>
            <div className="contact-options" aria-label="Official contact channels">
              <a className="contact-option" href={`mailto:${profile.email}`}>
                <span className="contact-option-icon" aria-hidden="true"><Mail size={19} /></span>
                <span className="contact-option-copy">
                  <span className="contact-option-label">EMAIL</span>
                  <strong>{profile.email}</strong>
                  <span className="contact-option-note">For internship inquiries &amp; opportunities.</span>
                </span>
                <ArrowUpRight className="contact-option-arrow" size={18} aria-hidden="true" />
              </a>
              <a className="contact-option" href="https://www.linkedin.com/in/tchong-hui-b4463a354/" target="_blank" rel="noreferrer">
                <span className="contact-option-icon" aria-hidden="true"><Linkedin size={19} /></span>
                <span className="contact-option-copy">
                  <span className="contact-option-label">LINKEDIN</span>
                  <strong>Tchong Hui</strong>
                  <span className="contact-option-note">Connect and message me on LinkedIn</span>
                </span>
                <ArrowUpRight className="contact-option-arrow" size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="page-width footer-inner"><span>© 2026 {profile.full_name}</span><div className="footer-links"><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div><a href="#top">Back to top <ArrowUpRight size={14} /></a></div></footer>

      {selectedCertificate && <div className="certificate-modal-backdrop" role="presentation" onClick={() => setSelectedCertificate(null)}><div className="certificate-modal" role="dialog" aria-modal="true" aria-label={`${selectedCertificate.title} preview`} onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" aria-label="Close certificate preview" onClick={() => setSelectedCertificate(null)}><X size={18} /></button>{selectedCertificate.image_url ? <img src={selectedCertificate.image_url} alt={`${selectedCertificate.title} certificate`} /> : <iframe src={selectedCertificate.certificate_url ?? ''} title={`${selectedCertificate.title} certificate`} />}</div></div>}
    </div>
  );
}

export default App;
