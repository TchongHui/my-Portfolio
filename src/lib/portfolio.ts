import { supabase } from '@/lib/supabase';

export interface PortfolioProfile {
  full_name: string;
  headline: string;
  bio: string;
  email: string;
  phone: string | null;
  location: string | null;
  degree: string;
  university: string;
  expected_graduation: number;
  cgpa: number;
  github_url: string | null;
  resume_text: string | null;
}

export interface PortfolioSkill {
  category: string;
  name: string;
  sort_order: number;
}

export interface PortfolioProject {
  project_number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  highlights: string[];
  featured: boolean;
  sort_order: number;
}

export interface PortfolioCertification {
  title: string;
  organiser: string;
  date_label: string;
  duration_label: string | null;
  achievement_label: string | null;
  description: string;
  certificate_url: string | null;
  image_url: string | null;
  sort_order: number;
}

export interface PortfolioEducation {
  degree: string;
  institution: string;
  location: string | null;
  date_label: string;
  result_label: string | null;
  description: string | null;
  sort_order: number;
}

export interface PortfolioContent {
  profile: PortfolioProfile;
  skills: PortfolioSkill[];
  projects: PortfolioProject[];
  certifications: PortfolioCertification[];
  education: PortfolioEducation[];
}

function isPortfolioProfile(value: unknown): value is PortfolioProfile {
  if (!value || typeof value !== 'object') return false;
  const profile = value as Partial<PortfolioProfile>;
  return typeof profile.full_name === 'string'
    && typeof profile.headline === 'string'
    && typeof profile.bio === 'string'
    && typeof profile.email === 'string'
    && typeof profile.degree === 'string'
    && typeof profile.university === 'string'
    && typeof profile.expected_graduation === 'number'
    && typeof profile.cgpa === 'number';
}

function isPortfolioSkill(value: unknown): value is PortfolioSkill {
  if (!value || typeof value !== 'object') return false;
  const skill = value as Partial<PortfolioSkill>;
  return typeof skill.category === 'string'
    && typeof skill.name === 'string'
    && typeof skill.sort_order === 'number';
}

function isPortfolioProject(value: unknown): value is PortfolioProject {
  if (!value || typeof value !== 'object') return false;
  const project = value as Partial<PortfolioProject>;
  return typeof project.project_number === 'string'
    && typeof project.title === 'string'
    && typeof project.category === 'string'
    && typeof project.description === 'string'
    && Array.isArray(project.tags)
    && project.tags.every((tag) => typeof tag === 'string')
    && Array.isArray(project.highlights)
    && project.highlights.every((highlight) => typeof highlight === 'string')
    && typeof project.featured === 'boolean'
    && typeof project.sort_order === 'number';
}

function isPortfolioCertification(value: unknown): value is PortfolioCertification {
  if (!value || typeof value !== 'object') return false;
  const certification = value as Partial<PortfolioCertification>;
  return typeof certification.title === 'string'
    && typeof certification.organiser === 'string'
    && typeof certification.date_label === 'string'
    && (certification.duration_label === null || typeof certification.duration_label === 'string')
    && (certification.achievement_label === null || typeof certification.achievement_label === 'string')
    && typeof certification.description === 'string'
    && (certification.certificate_url === null || typeof certification.certificate_url === 'string')
    && (certification.image_url === null || typeof certification.image_url === 'string')
    && typeof certification.sort_order === 'number';
}

function isPortfolioEducation(value: unknown): value is PortfolioEducation {
  if (!value || typeof value !== 'object') return false;
  const education = value as Partial<PortfolioEducation>;
  return typeof education.degree === 'string'
    && typeof education.institution === 'string'
    && (education.location === null || typeof education.location === 'string')
    && typeof education.date_label === 'string'
    && (education.result_label === null || typeof education.result_label === 'string')
    && (education.description === null || typeof education.description === 'string')
    && typeof education.sort_order === 'number';
}

export async function loadPortfolioContent(): Promise<PortfolioContent> {
  const [profileResult, skillsResult, projectsResult, certificationsResult, educationResult] = await Promise.all([
    supabase
      .from('portfolio_profile')
      .select('full_name, headline, bio, email, phone, location, degree, university, expected_graduation, cgpa, github_url, resume_text')
      .eq('slug', 'main')
      .maybeSingle(),
    supabase
      .from('portfolio_skills')
      .select('category, name, sort_order')
      .eq('is_active', true)
      .order('sort_order', { ascending: true }),
    supabase
      .from('portfolio_projects')
      .select('project_number, title, category, description, tags, highlights, featured, sort_order')
      .eq('is_published', true)
      .order('sort_order', { ascending: true }),
    supabase
      .from('portfolio_certifications')
      .select('title, organiser, date_label, duration_label, achievement_label, description, certificate_url, image_url, sort_order')
      .eq('is_published', true)
      .order('sort_order', { ascending: true }),
    supabase
      .from('portfolio_education')
      .select('degree, institution, location, date_label, result_label, description, sort_order')
      .eq('is_published', true)
      .order('sort_order', { ascending: true }),
  ]);

  const firstError = profileResult.error ?? skillsResult.error ?? projectsResult.error ?? certificationsResult.error ?? educationResult.error;
  if (firstError) throw new Error('Portfolio content could not be loaded.');
  if (!isPortfolioProfile(profileResult.data)) throw new Error('Portfolio profile data is invalid.');
  if (!Array.isArray(skillsResult.data) || !skillsResult.data.every(isPortfolioSkill)) throw new Error('Portfolio skills data is invalid.');
  if (!Array.isArray(projectsResult.data) || !projectsResult.data.every(isPortfolioProject)) throw new Error('Portfolio project data is invalid.');
  if (!Array.isArray(certificationsResult.data) || !certificationsResult.data.every(isPortfolioCertification)) throw new Error('Portfolio certification data is invalid.');
  if (!Array.isArray(educationResult.data) || !educationResult.data.every(isPortfolioEducation)) throw new Error('Portfolio education data is invalid.');

  return {
    profile: profileResult.data,
    skills: skillsResult.data,
    projects: projectsResult.data,
    certifications: certificationsResult.data,
    education: educationResult.data,
  };
}
