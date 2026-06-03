/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: 'Video Editing' | 'Graphic Design' | 'Photography' | 'Motion Graphics' | 'All';
  description: string;
  longDescription?: string;
  thumbnailUrl: string;
  videoUrl?: string; // Optional overlay for advertisements/reels
  tools: string[];
  featured: boolean;
  engagementStats?: {
    views?: string;
    likes?: string;
    shares?: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bulletPoints: string[];
  skillsAssociated: string[];
}

export interface Skill {
  name: string;
  level: number; // For progress bars (0-100)
  iconName?: string;
}

export interface SkillCategory {
  categoryName: string;
  skills: Skill[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string; // Dynamic icon reference
  deliverables: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  details?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarUrl: string;
  rating: number;
}
