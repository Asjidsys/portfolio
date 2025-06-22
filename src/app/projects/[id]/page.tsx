
import { notFound } from 'next/navigation';
import { Header } from '@/components/shared/Header';
import { Footer } from '@/components/shared/Footer';
import { readDb } from '@/lib/db';
import type { Metadata } from 'next';
import { ProjectDetailClientWrapper } from './project-detail-client';

interface ProjectDetailPageProps {
    params: { id: string };
}

// Generate metadata for the project page - THIS IS CORRECT IN A SERVER COMPONENT
export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { projects, siteInfo } = await readDb();
  const project = projects.find(p => p.id === params.id);
  
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  const ogImageUrl = project.images?.[0]?.url || siteInfo.ogImageUrl || 'https://placehold.co/1200x630.png';

  return {
    title: `${project.title} | ${siteInfo.websiteName}`,
    description: project.description,
    openGraph: {
      title: `${project.title} | ${siteInfo.websiteName}`,
      description: project.description,
      images: [{ url: ogImageUrl }],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | ${siteInfo.websiteName}`,
      description: project.description,
      images: [ogImageUrl],
    },
  };
}

// This is now a clean Server Component
export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const db = await readDb();
  const project = db.projects.find(p => p.id === params.id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Header navItems={db.navigation} siteName={db.siteInfo.websiteName} />
      <ProjectDetailClientWrapper project={project} />
      <Footer contactInfo={db.contact} />
    </>
  );
}
