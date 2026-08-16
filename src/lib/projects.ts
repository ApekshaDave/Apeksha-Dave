export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  category: 'AI/ML' | 'SaaS' | 'Cybersecurity' | 'Healthcare';
}

export const projectsData: Project[] = [
  {
    id: 'dr-owl',
    title: 'Dr. Owl',
    description: 'Specialized medical AI chatbot powered by Groq Llama 3.3 70B and FastAPI, providing rapid clinical knowledge retrieval and patient communication assistance.',
    techStack: ['Python', 'FastAPI', 'Groq Llama 3.3 70B', 'RAG', 'Tailwind CSS'],
    githubUrl: 'https://github.com/ApekshaDave',
    featured: true,
    category: 'Healthcare',
  },
  {
    id: 'voyage-ai',
    title: 'VoyageAI',
    description: 'Production multi-tenant B2B travel SaaS platform designed to streamline itinerary generation, agency workflows, and booking automation.',
    techStack: ['NestJS', 'PostgreSQL', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Docker'],
    githubUrl: 'https://github.com/ApekshaDave',
    featured: true,
    category: 'SaaS',
  },
  {
    id: 'agent-8',
    title: 'Agent 8 — Cybersecurity AI',
    description: 'Autonomous AI-powered cybersecurity agent for real-time threat analysis and vulnerability detection. The first in a planned series of 40 specialized security agents.',
    techStack: ['Python', 'AI Agents', 'LLMs', 'Threat Intel', 'Cybersecurity'],
    githubUrl: 'https://github.com/ApekshaDave',
    featured: true,
    category: 'Cybersecurity',
  },
  {
    id: 'hack-decoded',
    title: 'Hack-Decoded',
    description: 'Interactive CVE lookup and security threat intelligence tool giving developers instant access to vulnerability data and remediation steps.',
    techStack: ['TypeScript', 'Next.js', 'FastAPI', 'NVD API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/ApekshaDave',
    featured: false,
    category: 'Cybersecurity',
  },
];
