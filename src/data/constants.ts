
// This file now contains only constants that are not managed dynamically,
// and type definitions that are used across the application.
// All dynamic content (about, projects, services, etc.) is now stored in `src/data/db.json`.

export const ATIF_PORTFOLIO_DESCRIPTION = `Atif is a versatile Full-Stack Developer, UI/UX enthusiast, and Professional Graphics Designer with a passion for creating elegant and impactful digital experiences. With a strong foundation in modern web technologies including React, Next.js, Node.js, and Python, Atif excels at translating complex business requirements into intuitive and user-friendly applications. His portfolio showcases a diverse range of projects, from dynamic e-commerce platforms to data-driven dashboards and interactive web tools. Atif is a creative problem-solver, adept at both front-end aesthetics and back-end robustness, with growing expertise in Prompt Engineering to enhance AI interactions. He always strives for pixel-perfect execution and scalable solutions, and is also available for Freelance projects.`;

export const KEY_SKILLS: string[] = [
  "Full-Stack Development", "UI/UX Design", "Professional Graphics Designer", "Freelancer", "Creative Thinker", "React", "Next.js", "Node.js",
  "Python", "TypeScript", "JavaScript", "Tailwind CSS", "ShadCN UI",
  "Genkit", "Prompt Engineering", "Firebase", "PostgreSQL", "API Integration",
  "Mobile Development (React Native)", "Agile Methodologies"
];


// --- TYPE DEFINITIONS ---
// These types define the shape of the data stored in `db.json` and used throughout the app.

export interface SiteInfo {
  websiteName: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  ogImageUrl?: string; 
}

export interface AboutContent {
  text: string;
  imageUrl: string;
  imageHint: string;
}

export interface ProjectImage {
  id: string;
  url: string;
  hint?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  images: ProjectImage[];
  tags: string[];
  liveUrl?: string;
  showLiveUrlButton?: boolean;
  sourceUrl?: string;
  showSourceUrlButton?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company?: string;
  avatarUrl?: string;
  avatarHint?: string;
}

export type ServiceIconName = 'Server' | 'Palette' | 'Briefcase' | 'Brain';

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: ServiceIconName;
}

export const SOCIAL_PLATFORMS = ['Github', 'Linkedin', 'Twitter', 'Instagram', 'Facebook', 'Youtube', 'Other'] as const;
export type SocialPlatform = typeof SOCIAL_PLATFORMS[number];

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  url: string;
}

export interface ContactDetails {
  email: string;
  whatsappNumber: string;
  location: string;
  socials: SocialLink[];
}

export interface AdminMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  receivedAt: string;
}

export interface NavItem {
  name: string;
  href: string;
  isExternal?: boolean;
}

export interface EmailTemplates {
  userConfirmationGeneralHTML: string;
  userConfirmationProjectHTML: string;
  adminNotificationGeneralHTML: string;
  adminNotificationProjectHTML: string;
}

// These are used in the admin panel but are not part of the main DB.
export const LOCALSTORAGE_MESSAGES_KEY = "admin_messages_data";
export const LOCALSTORAGE_EMAIL_TEMPLATES_KEY = "admin_email_templates";

export const DEFAULT_EMAIL_TEMPLATES: EmailTemplates = {
  userConfirmationGeneralHTML: `
<html>
<body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f4f4f4;">
  <p>Hello {{userName}}, thank you for your message. We will get back to you soon.</p>
  <p>Your message: <br/> {{userMessageHTML}}</p>
</body>
</html>`,
  userConfirmationProjectHTML: `
<html>
<body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f4f4f4;">
  <p>Hello {{userName}}, thank you for your inquiry about {{projectTitleForEmail}}.</p>
  <p>Your idea: <br/> {{clientProjectIdeaHTML}}</p>
</body>
</html>`,
  adminNotificationGeneralHTML: `
<html>
<body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f4f4f4;">
  <p>New general inquiry from {{userName}} ({{userEmail}}).</p>
  <p>Message: <br/> {{userMessageHTML}}</p>
</body>
</html>`,
  adminNotificationProjectHTML: `
<html>
<body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f4f4f4;">
  <p>New project inquiry from {{userName}} ({{userEmail}}) regarding {{projectTitleForEmail}}.</p>
  <p>Client Idea: <br/> {{clientProjectIdeaHTML}}</p>
</body>
</html>`
};
