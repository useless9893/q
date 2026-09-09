export interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface FooterLink {
  label: string;
  href: string;
  isExternal?: boolean;
  comingSoon?: boolean;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface QuestionPaper {
  id: string;
  slug: string[];
  title: string;
  description: string;
  class: string;
  subject: string;
  board: string;
  years: string[];
  examTypes: string[];
  language: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  totalCombinedVolume?: number;
  difficulty?: number;
  content: string | null;
  relatedPaperIds?: string[];
}

export interface Subject {
  id: string;
  name: string;
  slug: string;
  icon?: string;
}

export interface ClassLevel {
  id: string;
  name: string;
  slug: string;
  gradeNumber?: number;
}

export interface Board {
  id: string;
  name: string;
  code: string;
  slug: string;
}
