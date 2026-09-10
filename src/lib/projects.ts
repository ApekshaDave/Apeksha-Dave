export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  category: 'AI/ML' | 'SaaS' | 'Cybersecurity' | 'Healthcare';
}

export const projectsData: Project[] = [
  {
    id: 'dr-owl',
    title: 'Dr. Owl — Medical RAG Assistant',
    description:
      'A retrieval-augmented assistant that performs real-time semantic search over 45,000+ validated clinical records with sub-second latency.',
    highlights: [
      'Fixed out-of-memory crashes on free-tier hosting by memory-mapping multi-GB vector indices from disk',
      'Built a custom relevance-filtering layer that keeps hallucinations near zero',
      'Routed generation through Groq\'s LPU hardware for response times that beat ungrounded commercial LLM APIs',
      'Every AI answer ships with real-time, human-readable source citations for auditability',
    ],
    techStack: [
      'React.js',
      'FastAPI',
      'FAISS',
      'Llama 3.3 70B',
      'Groq LPU',
      'Docker',
      'Vercel',
    ],
    githubUrl: 'https://github.com/ApekshaDave',
    featured: true,
    category: 'Healthcare',
  },
  {
    id: 'hack-decoded',
    title: 'HackDecoded — AI Cybersecurity Translator',
    description:
      "A platform that turns any cybersecurity news article into plain language, calibrated to who's reading it — student, manager, or business owner.",
    highlights: [
      'Sole developer, from architecture to deployment',
      'Features a URL/text threat decoder, CVE lookup, live threat intel feed, adaptive quiz engine, and a plain-language cyber glossary',
      'Live and publicly accessible, deployed on Vercel with global edge caching',
    ],
    techStack: [
      'React.js',
      'Llama 3.3',
      'Vercel',
      'CVE APIs',
      'Threat Intelligence APIs',
    ],
    demoUrl: 'https://hack-decoded.vercel.app',
    githubUrl: 'https://github.com/ApekshaDave',
    featured: true,
    category: 'Cybersecurity',
  },
  {
    id: 'agent-8',
    title: 'Agent 8 — AI-Powered Website Security Checkup',
    description:
      'The first agent in a planned 40-agent AI cybersecurity roadmap, built for Indian SMBs without in-house security teams.',
    highlights: [
      'Scans any URL for SSL validity, security headers, exposed sensitive files, and open dangerous ports',
      'Groq/Llama explains the findings in plain English',
      'Generates a downloadable PDF report',
      'Privacy-first — no scan data is stored; results disappear after the session',
    ],
    techStack: ['React.js', 'Tailwind CSS', 'FastAPI', 'Groq API', 'PostgreSQL'],
    githubUrl: 'https://github.com/ApekshaDave',
    featured: true,
    category: 'Cybersecurity',
  },
  {
    id: 'aqi-dashboard',
    title: 'Real-Time Local AQI Monitoring Dashboard',
    subtitle: 'Hackathon — GDG × Hack2Skill',
    description:
      'Led a cross-functional team to build a live air quality dashboard aggregating hyperlocal sensor data.',
    highlights: [
      'Automatic pollutant threshold alerts',
      'Owned sprint planning, task delegation, live demo prep, and stakeholder presentation',
      'Awarded Certificate of Participation',
    ],
    techStack: [
      'HTML',
      'CSS',
      'JavaScript',
      'Python',
      'IoT sensor integration',
    ],
    githubUrl: 'https://github.com/ApekshaDave',
    featured: true,
    category: 'AI/ML',
  },
];

