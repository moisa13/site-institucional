export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
  href: string;
}

export interface PortfolioCase {
  title: string;
  description: string;
  tags: string[];
  result: string;
  gradient: string;
  icon: string;
  image?: string;
  url?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  initials: string;
  rating: number;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  state: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ServiceDetail {
  icon: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  technologies: string[];
  process: ProcessStep[];
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  description: string;
}

export interface Value {
  icon: string;
  title: string;
  description: string;
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}
