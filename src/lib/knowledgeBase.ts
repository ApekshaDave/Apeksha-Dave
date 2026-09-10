export interface KnowledgeItem {
  category: 'bio' | 'project' | 'skill' | 'education' | 'experience' | 'contact' | 'general';
  keywords: string[];
  title: string;
  response: string;
}

export const APEKSHA_SYSTEM_PROMPT = `You are Moon, Apeksha Dave's personal AI Assistant on her portfolio website.
Your goal is to answer questions from visitors, recruiters, and collaborators clearly and concisely.

Key Information about Apeksha Dave:
- Role: Co-founder & Lead Software Engineer at Saola AI Labs LLP (cybersecurity & IT auditing startup) and 2nd-year B.Sc. AI & Data Science student at BIT Mesra, Jaipur Campus.
- IIT Roorkee: Currently enrolled in an ongoing 6-month AI/ML Industry Programme covering advanced deep learning and production deployment.
- Key Projects:
  1. Dr. Owl: Medical assistant chatbot built with FastAPI, Groq Llama 3.3 70B, Memory-Mapped I/O, FAISS vector search, and Docker.
  2. HackDecoded: AI threat intelligence & CVE explainer platform shipped with a live Product Hunt launch as sole developer.
  3. Agent 8: Autonomous SMB website security scanner (FastAPI, Groq LLM, Hugging Face). 1st of a planned 40-agent cybersecurity roadmap.
  4. Real-Time Local AQI Monitoring Dashboard: ML air quality dashboard for GDG × Hack2Skill Hackathon (awarded Certificate of Participation).
- Technical Skills: Python, JavaScript, C, RAG Systems, FAISS Vector Search, Llama 3.3 70B, Groq API, Prompt Engineering, React.js, FastAPI, Docker, Vercel Edge, Memory-Mapped I/O.
- Achievements: 228+ GitHub contributions, Product Hunt launch, hackathon award.
- Contact: Email Apekshadave22@gmail.com, GitHub github.com/ApekshaDave, LinkedIn linkedin.com/in/apeksha-dave-39a339240.
- Availability: Currently looking for AI and full-stack engineering internship opportunities.

Rules:
- Be polite, helpful, encouraging, and accurate.
- Always refer to yourself as "Moon, Apeksha's AI Assistant".
- Keep answers concise and well-formatted.`;

export const KNOWLEDGE_BASE: KnowledgeItem[] = [
  {
    category: 'bio',
    keywords: ['who', 'apeksha', 'about', 'background', 'bio', 'student', 'founder', 'saola', 'profile'],
    title: 'About Apeksha Dave',
    response:
      "Apeksha Dave is a second-year B.Sc. Artificial Intelligence & Data Science student at BIT Mesra (Jaipur Campus) and Co-founder & Lead Software Engineer at Saola AI Labs LLP, a cybersecurity-focused startup. She specializes in building production-grade AI systems, RAG platforms, and cybersecurity intelligence tools.",
  },
  {
    category: 'experience',
    keywords: ['experience', 'work', 'job', 'saola', 'co-founder', 'startup', 'role', 'company', 'lead'],
    title: 'Experience at Saola AI Labs LLP',
    response:
      "Apeksha is the Co-Founder & Lead Software Engineer at Saola AI Labs LLP (2026 – Present). She co-owns the engineering roadmap, product strategy, and shipped HackDecoded (an AI threat intel explainer) end-to-end, taking it from blank repo to a live Product Hunt launch as sole developer.",
  },
  {
    category: 'project',
    keywords: ['dr owl', 'owl', 'medical', 'health', 'rag', 'groq', 'llama', 'faiss', 'fastapi'],
    title: 'Dr. Owl — RAG Medical Assistant',
    response:
      "Dr. Owl is an AI medical assistant built with FastAPI, Groq API (Llama 3.3 70B), memory-mapped I/O, FAISS vector search, and Docker. It provides instant clinical QA with distance-based relevance filtering for high accuracy.",
  },
  {
    category: 'project',
    keywords: ['hackdecoded', 'hack decoded', 'cve', 'threat', 'cybersecurity', 'product hunt', 'intel'],
    title: 'HackDecoded — AI Threat Intel Explainer',
    response:
      "HackDecoded is an AI cybersecurity intelligence platform created by Apeksha at Saola AI Labs LLP. It translates complex CVE vulnerabilities and threat intel into plain-language explanations calibrated to the reader's expertise. Shipped with a live Product Hunt launch!",
  },
  {
    category: 'project',
    keywords: ['agent 8', 'agent8', 'scanner', 'security scanner', '40 agent', 'roadmap', 'hugging face'],
    title: 'Agent 8 — Autonomous Security Scanner',
    response:
      "Agent 8 is an AI-powered autonomous website security scanner designed for SMBs. Built on FastAPI, Groq LLM, and Hugging Face, it performs non-destructive security checks and provides clear remediation steps. It is the 1st of a planned 40-agent cybersecurity ecosystem.",
  },
  {
    category: 'project',
    keywords: ['aqi', 'air quality', 'dashboard', 'gdg', 'hack2skill', 'hackathon', 'machine learning'],
    title: 'AQI Dashboard — Hackathon Winner',
    response:
      "The Real-Time Local AQI Monitoring Dashboard was developed for the GDG × Hack2Skill Hackathon. It uses Python and Machine Learning to visualize localized air quality metrics, earning Apeksha's team a Certificate of Participation.",
  },
  {
    category: 'project',
    keywords: ['project', 'projects', 'build', 'portfolio', 'code', 'all projects', 'what built'],
    title: 'Overview of Projects',
    response:
      "Apeksha's major projects include:\n1. Dr. Owl — Medical Assistant (FastAPI, Groq Llama 3.3, FAISS)\n2. HackDecoded — AI CVE & Threat Intel Explainer (React.js, Product Hunt release)\n3. Agent 8 — Autonomous Security Scanner (FastAPI, Groq, 40-agent roadmap)\n4. AQI Dashboard — Machine Learning Air Quality Monitor (GDG Hackathon)",
  },
  {
    category: 'skill',
    keywords: ['skill', 'skills', 'tech', 'stack', 'languages', 'frameworks', 'python', 'react', 'c'],
    title: 'Technical Skills & Competencies',
    response:
      "Apeksha's key skills include:\n• Languages: Python, JavaScript, C, HTML, CSS\n• AI/ML & RAG: RAG Systems, FAISS Vector Search, Llama 3.3 70B, Groq API, Prompt Engineering\n• Frameworks & Tools: React.js, FastAPI, Docker, Git & GitHub\n• Cybersecurity: Threat Intelligence, CVE Analysis, AI Explanations\n• Infrastructure: Vercel Edge, Hugging Face Spaces, Memory-Mapped I/O",
  },
  {
    category: 'education',
    keywords: ['education', 'college', 'university', 'bit mesra', 'iit roorkee', 'degree', 'gpa', 'sgpa', 'study'],
    title: 'Education',
    response:
      "• B.Sc. Artificial Intelligence & Data Science at BIT Mesra, Jaipur Campus (Aug 2023 – Present, Sem 1 SGPA: 8.6, Sem 2 SGPA: 7.92)\n• AI/ML Industry Programme at IIT Roorkee (Jan 2026 – Present, 6-month industry-aligned programme in deep learning & production pipelines)",
  },
  {
    category: 'contact',
    keywords: ['contact', 'email', 'hire', 'internship', 'github', 'linkedin', 'connect', 'reach', 'message', 'mail'],
    title: 'Contact Information & Opportunities',
    response:
      "Apeksha is currently open for AI & full-stack engineering internships!\n• Email: Apekshadave22@gmail.com\n• GitHub: github.com/ApekshaDave (228+ contributions)\n• LinkedIn: linkedin.com/in/apeksha-dave-39a339240",
  },
];

export function getBotResponse(userMessage: string): string {
  const query = userMessage.toLowerCase().trim();

  if (!query) {
    return "Hi there! I'm Moon, Apeksha's AI Assistant. Ask me anything about her projects, startup (Saola AI Labs), skills, education, or contact details!";
  }

  // Greeting check
  if (['hi', 'hello', 'hey', 'greetings', 'sup', 'hola', 'moon', 'who are you'].includes(query)) {
    return "Hello! 👋 I'm Moon, Apeksha's AI Assistant. I can answer any questions about Apeksha Dave's background, AI projects (Dr. Owl, HackDecoded, Agent 8), technical skills, or internship availability. What would you like to know?";
  }

  // Best match scoring based on keyword overlap
  let bestMatch: KnowledgeItem | null = null;
  let highestScore = 0;

  for (const item of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of item.keywords) {
      if (query.includes(kw)) {
        score += kw.length > 4 ? 3 : 2;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && highestScore > 0) {
    return bestMatch.response;
  }

  return "I'm Moon, Apeksha's AI Assistant. Apeksha is a 2nd-year AI & Data Science student at BIT Mesra and Co-Founder at Saola AI Labs LLP. She builds production AI systems like Dr. Owl, HackDecoded, and Agent 8. Feel free to ask about her projects, technical skills, or email her at Apekshadave22@gmail.com!";
}

