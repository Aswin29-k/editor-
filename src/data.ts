/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, ExperienceItem, SkillCategory, ServiceItem, EducationItem, TestimonialItem } from './types';

export const PERSONAL_INFO = {
  name: 'Sakthinathan S',
  role: 'Creative Media Specialist',
  titles: [
    'Video Editor',
    'Graphic Designer',
    'Content Creator',
    'Photographer'
  ],
  tagline: 'Transforming Ideas into Visual Stories Through Creative Editing, Design, and Content Creation.',
  summary: 'Passionate and creative Video Editor, Graphic Designer, Photographer, and Social Media Coordinator with 1.5 years of professional experience. Skilled in creating engaging visual content, brand identity designs, promotional videos, social media content, and creative storytelling through digital media.',
  aboutMe: 'I am a creative media professional with expertise in video editing, graphic design, camera handling, photography, and content creation. I have worked with studios, branding agencies, and freelance clients to deliver high-quality visual content that enhances brand presence and audience engagement.',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600', // Premium visual look
  heroBgUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1920', // Abstract 3D shape wave background (elegant graphite/dark mood)
  contact: {
    phone: '9344590582',
    email: 'sakthinthans.s@gmail.com',
    address: '3/192, Tharangambadi, Mayiladuthurai – 609313',
    whatsapp: 'https://wa.me/919344590582?text=Hi%20Sakthinathan,%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project!',
    instagram: 'https://instagram.com/sakthinathan_s_', // Custom beautiful visual handles
    linkedin: 'https://linkedin.com/in/sakthinathan-s'
  }
};

export const EXPERIENCE_HISTORY: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Video Editor & Graphic Designer',
    company: 'Am Studio',
    location: 'Tharangambadi',
    period: '2025 – 2026',
    bulletPoints: [
      'Edited promotional videos, social media reels, short films, and high-impact advertisements.',
      'Designed posters, banners, thumbnails, and interactive marketing creatives to bolster social traffic.',
      'Collaborated closely with clients to brainstorm concepts and develop engaging visual content matching their brand guidelines.'
    ],
    skillsAssociated: ['DaVinci Resolve', 'CapCut', 'Adobe After Effects', 'Adobe Photoshop', 'Poster Design']
  },
  {
    id: 'exp-2',
    role: 'Freelance Creative Designer',
    company: 'Test2Build',
    location: 'Freelance / Remote',
    period: 'Ongoing',
    bulletPoints: [
      'Spearheaded professional-level video editing and brand positioning projects.',
      'Produced high-engagement social media content across active channels.',
      'Created bespoke marketing collaterals and promotional design works for target demographies.'
    ],
    skillsAssociated: ['Video Editing', 'Branding Design', 'Social Media Management', 'Canva AI']
  },
  {
    id: 'exp-3',
    role: 'Branding Designer',
    company: 'Mayinmai Branding',
    location: 'Remote / Project-based',
    period: 'Portfolio / Freelance',
    bulletPoints: [
      'Engineered holistic brand identity design systems including typography and layouts.',
      'Constructed responsive social media marketing creatives targeting growth hooks.',
      'Delivered physical and digital visual branding materials aligned with market trends.'
    ],
    skillsAssociated: ['Adobe Illustrator', 'CorelDRAW', 'Branding Design', 'Visual Storytelling']
  },
  {
    id: 'exp-4',
    role: 'Social Media Coordinator & Photographer',
    company: 'CARE College of Engineering',
    location: 'Trichy, India',
    period: 'Academic / Internship',
    bulletPoints: [
      'Managed all key institutional social media campaigns, driving exponential viewer reach.',
      'Covered primary collegiate events through professional-grade cinematography, event photography, and post-production videography.',
      'Planned future content calendars and enhanced student and public audience engagement metrics.'
    ],
    skillsAssociated: ['Camera Handling', 'Photography', 'Videography', 'Social Media Management']
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    categoryName: 'Video Editing',
    skills: [
      { name: 'DaVinci Resolve', level: 95 },
      { name: 'CapCut Studio', level: 92 },
      { name: 'Adobe After Effects', level: 85 }
    ]
  },
  {
    categoryName: 'Graphic Design',
    skills: [
      { name: 'Adobe Photoshop', level: 95 },
      { name: 'Adobe Illustrator', level: 90 },
      { name: 'CorelDRAW', level: 80 }
    ]
  },
  {
    categoryName: 'Creative Core Skills',
    skills: [
      { name: 'Camera Handling & Gear', level: 90 },
      { name: 'Photography & Lighting', level: 92 },
      { name: 'Videography', level: 88 },
      { name: 'Social Media Management', level: 85 },
      { name: 'Branding Design', level: 90 },
      { name: 'Visual Storytelling', level: 94 }
    ]
  },
  {
    categoryName: 'AI & Next-Gen Tools',
    skills: [
      { name: 'Claude AI (Prompting)', level: 95 },
      { name: 'Adobe Firefly', level: 88 },
      { name: 'Canva AI Creative Suite', level: 92 },
      { name: 'AI Image Generators', level: 90 },
      { name: 'AI Content Tools', level: 85 }
    ]
  }
];

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Commercial Video Editing',
    category: 'Video Editing',
    description: 'Cinematic corporate and promotional campaigns crafted with Davinci Resolve and After Effects, featuring seamless transitions, sound design, and elegant color grading.',
    longDescription: 'High-production value video editing specialized for brand commercials, social advertising, and corporate announcements. Focuses heavily on precise color grading, pacing, background score normalization, and adding premium title typography.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1622737133809-d95047b9e673?auto=format&fit=crop&q=80&w=800',
    tools: ['DaVinci Resolve', 'After Effects', 'Premium Sound Design'],
    featured: true,
    engagementStats: { views: '15.4K', likes: '1.2K' }
  },
  {
    id: 'proj-2',
    title: 'High-Engagement Social Reels',
    category: 'Video Editing',
    description: 'Snappy, attention-grabbing interactive reels designed with fast-paced cuts, captions, and trendy audio formatting customized for maximum organic reach.',
    longDescription: 'Engineered for viral retention on platforms like Instagram and YouTube Shorts. Dynamic hook pacing, manual text tracking, caption designs, sound impact addition, and visual adjustments to fit 9:16 mobile aesthetics perfectly.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800',
    tools: ['CapCut', 'Custom Audios', 'Velocity Mapping'],
    featured: true,
    engagementStats: { views: '142K', likes: '11.8K', shares: '2.4K' }
  },
  {
    id: 'proj-3',
    title: 'Modern Brand Identity & Guidelines',
    category: 'Graphic Design',
    description: 'Comprehensive brand kits mapping out sophisticated typography schemes, sleek vector logo drafts, and holistic color schemes for digital products.',
    longDescription: 'Holistic branding created for agencies. This includes vectors, mockups, logo guidelines, high-contrast layouts, typography hierarchy, print advertisements, and dynamic collateral designs.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Brand Guidelines'],
    featured: true
  },
  {
    id: 'proj-4',
    title: 'Event Photography Excellence',
    category: 'Photography',
    description: 'Immersive low-light event photography capturing raw human emotions, dramatic key lighting, and high-contrast ambient candids.',
    longDescription: 'Professional coverage of live college events, corporate conferences, and cultural celebrations. Specialized in managing multi-point ambient lights, lens choice adjustments, and clean Adobe Lightroom color presets.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800',
    tools: ['Sony Mirrorless', 'Lightroom presets', 'Wide Prime Lenses'],
    featured: true
  },
  {
    id: 'proj-5',
    title: 'Dynamic Logo Motion Graphics',
    category: 'Motion Graphics',
    description: 'Interactive title card animations, animated logo reveals, and custom Lottie templates to raise brand sophistication.',
    longDescription: 'Cinematic intro cards and animated logos utilizing modern graph-editor easing curves, glowing particle vectors, visual transitions, and custom-designed glitch or fluid motion patterns.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800',
    tools: ['After Effects', 'Keyframe curves', 'Vector assets'],
    featured: false
  },
  {
    id: 'proj-6',
    title: 'Candid Poster & Thumbnail Layouts',
    category: 'Graphic Design',
    description: 'Eye-catching poster layouts, digital event flyers, and highly optimized YouTube thumbnails built to maximize click-through rates.',
    longDescription: 'High-contrast poster designs combing beautiful typeface layout alignments, glowing gradients, photo masks, and strong typographic callouts to capture public eye instantly.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&q=80&w=800',
    tools: ['Adobe Photoshop', 'CorelDRAW', 'Typographic Spacing'],
    featured: false
  },
  {
    id: 'proj-7',
    title: 'Product Advertisement Reels',
    category: 'Video Editing',
    description: 'Premium short-form video commercials focusing on macro angles, precise lighting, and sound synchronization for commercial products.',
    longDescription: 'Specialized 15-second visual campaigns showing off product features through dynamic visual transitions, macro lensing, simulated water splashes, lighting swoops, and high-end sound cues.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800',
    tools: ['Sony Macro Lens', 'DaVinci Resolve', 'Product Styling'],
    featured: true,
    engagementStats: { views: '32.1K', likes: '3.4K' }
  },
  {
    id: 'proj-8',
    title: 'YouTube Narrative Content Editing',
    category: 'Video Editing',
    description: 'Retentive narrative video editing with custom overlay assets, multi-cam switching, ambient background noise reduction, and B-Roll weaving.',
    longDescription: 'Full-length storytelling and tutorial videos edited for pacing. Includes adding B-roll inserts, interactive diagrams, screen recording integration, zoom transitions, and clear voice track enhancements.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800',
    tools: ['DaVinci Resolve', 'Sound Multi-band Compressors', 'B-Roll Library'],
    featured: false
  }
];

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'Bachelor of Engineering (Mechanical Engineering)',
    institution: 'CARE College of Engineering',
    location: 'Trichy, India',
    period: '2023 – 2027',
    details: 'Leveraging core engineering principles to structure logical content development, event management, and leading the collegiate media committee.'
  },
  {
    id: 'edu-2',
    degree: 'Diploma in Graphic Design',
    institution: 'Branzone School',
    location: 'Erode, Tamil Nadu, India',
    period: 'Professional Certification',
    details: 'Mastery over industrial design rules, typography pairing, professional graphics composition, brand assets architecture, and advanced vector artwork systems.'
  },
  {
    id: 'edu-3',
    degree: 'Higher Secondary Education',
    institution: 'T.H.S.S Higher Secondary School',
    location: 'Porayar, India',
    period: 'Completed in 2023',
    details: 'Specialized in Biology & Mathematics (Bio-Maths) with primary interest in digital photography and graphic art.'
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Professional Video Editing',
    description: 'From YouTube content and TikToks to cinematic corporate promotions, commercials, and short films. I provide pacing, sound effects, grading, and title work that rivets viewer focus.',
    icon: 'Video',
    deliverables: ['Color Grading & LUT Integration', 'Multi-camera Syncing', 'Audio Sweetening & Sound FX', 'Pacing & Narrative Edits']
  },
  {
    id: 'srv-2',
    title: 'Graphic & Poster Design',
    description: 'Bold thumb-stopping social posts, YouTube thumbnails, movie posters, party flyers, and advertisement banners built to convert attention into active clicks.',
    icon: 'Layers',
    deliverables: ['YouTube Thumbnails (high CTR)', 'Cinematic Poster Designs', 'Social Media Carousel Packs', 'Event Branding Materials']
  },
  {
    id: 'srv-3',
    title: 'Brand Identity Design',
    description: 'Crafting premium corporate guidelines, modern typographic rules, elegant wordmarks, and visual themes that make startup models feel established.',
    icon: 'Laptop',
    deliverables: ['Logo & Sub-mark Vectors', 'Premium Corporate Brand Books', 'Typography Alignment Guides', 'Stationery & Mockup Previews']
  },
  {
    id: 'srv-4',
    title: 'Event Photography & Videography',
    description: 'Candid event reporting, portfolio photography, product capture, and short promo clips that turn standard events into historical highlights.',
    icon: 'Camera',
    deliverables: ['Sony Mirrorless UHD Capture', 'Low-light Event Candy Shots', 'B-Roll & Promotional Highlights', 'Color Correction in Adobe Lightroom']
  },
  {
    id: 'srv-5',
    title: 'Social Media Management',
    description: 'Structured scheduling, custom caption hooks, audience interaction strategies, and platform-specific content planning optimized for Instagram & TikTok.',
    icon: 'Compass',
    deliverables: ['Audience Engagement Audits', 'Daily Hook & Script Formats', 'Content Scheduling Sheets', 'Analytics & Reach Reporting']
  },
  {
    id: 'srv-6',
    title: 'AI-Assisted Creative Solutions',
    description: 'Harnessing the speed of state-of-the-art AI systems (Claude, Midjourney, Canva AI) to safely scale content drafts, generate imagery assets, and automate scripting.',
    icon: 'Sparkles',
    deliverables: ['Generative Asset Composition', 'AI Voice-Over & Script Drafts', 'Intelligent Prompting Pipelines', 'Automated Thumbnail Concepts']
  }
];

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Goutham Raj',
    role: 'Creative Director',
    company: 'Am Studio',
    content: 'Sakthinathan is a rare gem in post-production. He understands narrative pacing perfectly. Under tight schedules, he edited promotional reels that got massive social hits. His design and editing work is remarkably clean.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    rating: 5
  },
  {
    id: 't-2',
    name: 'Nisha Sundar',
    role: 'Marketing Head',
    company: 'Mayinmai Branding',
    content: 'We hired him to deliver digital posters and interactive brand creatives. Not only is he skilled with Illustrator and Photoshop, but his work with AI-assisted creative workflows saved us tons of concepting hours.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    rating: 5
  },
  {
    id: 't-3',
    name: 'Balaji K',
    role: 'Media Lead',
    company: 'CARE Campus Network',
    content: 'His camera style is gorgeous. During college events, Sakthinathan managed the photography team and personally captured candid photos that we still use across all newspaper and social publications.',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    rating: 5
  }
];
