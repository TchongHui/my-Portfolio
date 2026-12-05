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
