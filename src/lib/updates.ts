export type UpdateType = 'Upcoming' | 'Update' | 'In Progress';

export interface UpdateEntry {
  id: string;
  date: string; // YYYY-MM-DD or Month YYYY
  displayDate: string;
  type: UpdateType;
  title: string;
  description: string;
  location?: string;
  link?: {
    label: string;
    url: string;
  };
  tags?: string[];
}

export const updatesData: UpdateEntry[] = [
  {
    id: '1',
    date: '2026-09-15',
    displayDate: 'September 15, 2026',
    type: 'Upcoming',
    title: 'Keynote Speaker at AI Startup Summit 2026',
    description: 'Delivering a presentation on "Building Production-Grade Multimodal RAG Pipelines with Open Source VLMs".',
    location: 'Bengaluru, India',
    link: {
      label: 'Event Details & Registration',
      url: 'https://example.com/ai-summit-2026',
    },
    tags: ['Keynote', 'Multimodal AI', 'Startups'],
  },
  {
    id: '2',
    date: '2026-08-01',
    displayDate: 'August 2026',
    type: 'In Progress',
    title: 'Benchmarking Quantized Small Language Models (SLMs) on Edge Medical Hardware',
    description: 'Investigating GGUF vs AWQ 4-bit quantization schemes for 3B-7B parameter models running locally on low-power device nodes.',
    tags: ['Research', 'SLMs', 'Edge Computing'],
  },
  {
    id: '3',
    date: '2026-07-20',
    displayDate: 'July 20, 2026',
    type: 'Update',
    title: 'Closed Seed Grant for Healthcare Research Platform',
    description: 'Our startup secured non-dilutive research grant funding to accelerate automated clinical report extraction.',
    tags: ['Funding', 'Startup Milestone', 'Healthcare'],
  },
  {
    id: '4',
    date: '2026-06-10',
    displayDate: 'June 10, 2026',
    type: 'Upcoming',
    title: 'Workshop: Hands-On Fine-Tuning Vision Transformers with PyTorch',
    description: 'Leading a 3-hour practical lab for graduate students on parameter-efficient fine-tuning (LoRA) for visual domain adaptation.',
    location: 'University Campus & Live Stream',
    tags: ['Workshop', 'PyTorch', 'Teaching'],
  },
  {
    id: '5',
    date: '2026-05-18',
    displayDate: 'May 18, 2026',
    type: 'Update',
    title: 'Published Paper Preprint: Spatial Attention in Vision Transformers',
    description: 'Released our preliminary paper exploring localized self-attention masks for high-resolution document layout recognition.',
    link: {
      label: 'Read Preprint on arXiv',
      url: 'https://arxiv.org',
    },
    tags: ['Publication', 'ArXiv', 'Computer Vision'],
  },
];
