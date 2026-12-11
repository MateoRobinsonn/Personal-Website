// Single source of truth for the site's content, kept in sync with
// public/Mateo-Robinson-Resume.pdf. Update here and every section re-renders.

export const profile = {
  name: 'Mateo Robinson',
  role: 'Full-Stack Software Engineer',
  tagline:
    'full-stack engineer and CS student at the University of Washington. I build polished interfaces and the pipelines, APIs, and data layers that keep them running.',
  location: 'Seattle, WA',
  email: 'Mateor7@uw.edu',
  github: 'https://github.com/MateoRobinsonn',
  linkedin: 'https://www.linkedin.com/in/mateo-robinson/',
  resumeUrl: `${import.meta.env.BASE_URL}Mateo-Robinson-Resume.pdf`,
  availability: 'Open to internships & new-grad SWE roles',
}

export type Experience = {
  role: string
  org: string
  location: string
  period: string
  summary: string
  bullets: string[]
  stack?: string[]
  /** Show the ingestion-pipeline case study under this role. */
  caseStudy?: boolean
}

export const experience: Experience[] = [
  {
    role: 'Software Engineer',
    org: 'Perfect Pair · Spark Program',
    location: 'Seattle, WA',
    period: 'Aug 2026 – Sept 2026',
    summary:
      'Contributed to a nonprofit volunteer platform, a TypeScript, Next.js, and Firebase app for managing volunteer events and resources.',
    bullets: [
      'Designed and implemented a document ingestion pipeline that detects new and modified Google Drive resources and normalizes Docs, Sheets, Slides, and PDFs into Markdown for downstream search and chatbot retrieval.',
      'Built a Cloudflare Workers pipeline using scheduled jobs, Queues, R2 object storage, and D1 metadata to process documents independently and persist synchronization state.',
      'Designed idempotent updates and failure tracking using Drive file IDs, database upserts, sync statuses, and error logging to prevent duplicates and surface failed document processing.',
    ],
    stack: ['TypeScript', 'Cloudflare Workers', 'Queues', 'R2', 'D1', 'Google Drive API', 'Next.js', 'Firebase'],
    caseStudy: true,
  },
  {
    role: 'Robotics Teacher',
    org: 'AI & Robotics Academy',
    location: 'Seattle, WA',
    period: 'Oct 2026 – Present',
    summary:
      'Part-time. I teach elementary school students robotics, engineering, and programming through hands-on STEM projects.',
    bullets: [
      'Guide students in designing, assembling, and programming robotic systems using motors, gears, batteries, and microcontrollers.',
      'Provide individualized technical guidance, encouraging computational thinking, creative problem-solving, and collaborative learning.',
      'Facilitate an eight-week STEM curriculum that connects engineering principles to real-world applications.',
    ],
  },
  {
    role: 'Student Technician',
    org: 'University of Washington',
    location: 'Seattle, WA',
    period: 'Oct 2024 – Present',
    summary: 'Keep classroom technology running for students and faculty across campus.',
    bullets: [
      'Diagnose hardware, software, audiovisual, and connectivity issues and restore classroom systems under time pressure.',
      'Coordinate equipment maintenance with other technicians and help train new team members.',
      'Investigate recurring technical issues, identify root causes, and communicate effective solutions to faculty, staff, and technical teams.',
    ],
  },
]

/** The Perfect Pair ingestion pipeline, broken into stages for the case study. */
export const pipelineStages: { label: string; tech: string; detail: string }[] = [
  {
    label: 'Detect',
    tech: 'Cron Trigger · Drive API',
    detail: 'Scheduled jobs scan Google Drive for new and modified resources.',
  },
  {
    label: 'Enqueue',
    tech: 'Cloudflare Queues',
    detail: 'Each file becomes its own message, so documents are processed independently.',
  },
  {
    label: 'Normalize',
    tech: 'Workers',
    detail: 'Docs, Sheets, Slides, and PDFs are converted into clean Markdown.',
  },
  {
    label: 'Persist',
    tech: 'R2 · D1',
    detail: 'Content goes to R2; sync state, statuses, and errors are upserted into D1.',
  },
]

export type Project = {
  name: string
  tagline: string
  context: string
  period: string
  bullets: string[]
  layers: { client: string[]; server: string[]; data: string[] }
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: 'Intimo Y Casual',
    tagline: 'Bilingual e-commerce storefront',
    context: 'Sole developer for a family-run resale business in Colombia',
    period: 'June 2025 – Present',
    bullets: [
      'Built a bilingual Next.js storefront with a product catalog and customer account management.',
      'Implemented Firebase authentication, authorization, data storage, and security rules to securely manage users and customer orders.',
      'Integrated a WhatsApp-based ordering workflow to streamline customer communication and reduce manual order coordination.',
    ],
    layers: {
      client: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      server: ['Firebase Auth', 'Security Rules', 'WhatsApp ordering'],
      data: ['Firebase'],
    },
    links: [{ label: 'GitHub', href: 'https://github.com/MateoRobinsonn' }],
  },
  {
    name: 'Bill-y',
    tagline: 'AI financial coach with a voice',
    context: 'Top 5 of 30+ teams at HuskyHack (Sound Credit Union + UW Tacoma)',
    period: 'Nov 2025',
    bullets: [
      'Co-developed a Flutter voice assistant that transcribed spoken questions and streamed ElevenLabs audio responses over WebSockets.',
      'Integrated OpenRouter chat completions with conversation history and demo financial data to personalize multi-turn budgeting guidance.',
      'Implemented local notifications that used preset locations and financial profiles to suggest card rewards and deliver spending reminders.',
    ],
    layers: {
      client: ['Flutter', 'Local notifications'],
      server: ['OpenRouter API', 'ElevenLabs API', 'WebSockets'],
      data: ['Conversation history', 'Financial profiles'],
    },
  },
  {
    name: 'Globe Gram',
    tagline: 'Multi-user travel planner',
    context: '6-person team · CSE 403 Software Engineering',
    period: 'Jan 2025 – Mar 2025',
    bullets: [
      'Designed backend services and REST APIs supporting itinerary creation and management for a multi-user travel application.',
      'Developed AI-powered recommendation logic using user location, budget, and travel plans to generate personalized suggestions.',
      'Integrated Google Maps APIs for location-aware itinerary visualization and GitHub Actions for automated testing and deployment.',
    ],
    layers: {
      client: ['React Native', 'TypeScript', 'Google Maps'],
      server: ['NestJS', 'REST APIs', 'GitHub Actions'],
      data: ['PostgreSQL'],
    },
    links: [{ label: 'GitHub', href: 'https://github.com/hruif/TravelPartner' }],
  },
]

export const skills: { category: string; items: string[] }[] = [
  { category: 'Languages', items: ['Java', 'Python', 'C', 'C++', 'TypeScript', 'JavaScript', 'SQL'] },
  { category: 'Frameworks', items: ['React', 'Next.js', 'React Native', 'Node.js', 'NestJS', 'Tailwind CSS'] },
  {
    category: 'Data / Cloud',
    items: ['PostgreSQL', 'SQL Server', 'Firebase', 'Cloudflare Workers', 'R2', 'D1', 'Azure', 'AWS'],
  },
  { category: 'Tools', items: ['Git', 'Linux', 'REST APIs', 'GitHub Actions', 'CI/CD', 'Google Drive API', 'GDB'] },
]

export type EducationEntry = {
  school: string
  location: string
  degree: string
  period: string
}

export const education: EducationEntry[] = [
  {
    school: 'University of Washington',
    location: 'Seattle, WA',
    degree: "B.S. Computer Science · Dean's List",
    period: 'Aug 2023 – June 2027',
  },
  {
    school: 'Pierce College Fort Steilacoom',
    location: 'Lakewood, WA',
    degree: "A.S. General Transfer · Dean's List",
    period: 'Sept 2021 – June 2023',
  },
]
