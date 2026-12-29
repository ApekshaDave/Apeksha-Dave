import { RetroOfficeViewer } from '@/components/RetroOfficeViewer';

export const metadata = {
  title: 'Projects — Apeksha Dave',
  description:
    'Interactive 3D developer desk showcasing my projects, engineering journey, about info, blog preview, and contact details.',
};

export default function ProjectsPage() {
  return <RetroOfficeViewer modelUrl="/models/90s-retro-office-pack.glb" />;
}
