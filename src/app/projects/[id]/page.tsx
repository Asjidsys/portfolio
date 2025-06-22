
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Container } from '@/components/shared/Container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { Header } from '@/components/shared/Header';
import { Footer } from '@/components/shared/Footer';
import { ScrollAnimationWrapper } from '@/components/shared/ScrollAnimationWrapper';
import { ProjectCarousel } from '@/components/shared/ProjectCarousel';
import { readDb } from '@/lib/db';
import type { Metadata } from 'next';
import type { Project } from '@/data/constants';

interface ProjectDetailPageProps {
    params: { id: string };
}

// Generate metadata for the project page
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

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const db = await readDb();
  const project = db.projects.find(p => p.id === params.id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Header navItems={db.navigation} siteName={db.siteInfo.websiteName} />
      <main className="flex-grow bg-background">
        <Container className="py-12 md:py-20">
          <ScrollAnimationWrapper animationClassName="animate-fade-in">
            <Button variant="outline" asChild className="mb-8 group">
              <Link href="/projects">
                <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                Back to Gallery
              </Link>
            </Button>
          </ScrollAnimationWrapper>

          <article className="bg-card p-6 sm:p-8 md:p-10 rounded-lg shadow-xl">
            <ScrollAnimationWrapper animationClassName="animate-fade-in-up" delay="100ms">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-primary mb-6">
                {project.title}
              </h1>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animationClassName="animate-fade-in-up" delay="200ms">
                <ProjectCarousel project={project} />
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animationClassName="animate-fade-in-up" delay="300ms">
              <div className="prose prose-invert prose-sm sm:prose-base max-w-none text-muted-foreground leading-relaxed mb-8">
                <div dangerouslySetInnerHTML={{ __html: project.longDescription.replace(/\n/g, '<br />') }} />
              </div>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animationClassName="animate-fade-in-up" delay="400ms">
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-3">Technologies & Skills:</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary border-primary/20 px-3 py-1 text-sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animationClassName="animate-fade-in-up" delay="500ms">
              <div className="flex flex-wrap gap-3">
                {(project.showLiveUrlButton === undefined || project.showLiveUrlButton) && project.liveUrl && (
                  <Button asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                    </a>
                  </Button>
                )}
                {(project.showSourceUrlButton === undefined || project.showSourceUrlButton) && project.sourceUrl && (
                  <Button variant="outline" asChild>
                    <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" /> View Source
                    </a>
                  </Button>
                )}
              </div>
            </ScrollAnimationWrapper>
          </article>
        </Container>
      </main>
      <Footer contactInfo={db.contact} />
    </>
  );
}
