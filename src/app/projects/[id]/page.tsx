
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/shared/Container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { Header } from '@/components/shared/Header';
import { Footer } from '@/components/shared/Footer';
import { ScrollAnimationWrapper } from '@/components/shared/ScrollAnimationWrapper';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel-client"; // Using a client-side version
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

// Client component to handle carousel interactions
function ProjectCarousel({ project }: { project: Project }) {
  const [currentImage, setCurrentImage] = useState(1);
  const [totalImages, setTotalImages] = useState(project.images?.length || 0);

  const handleSetApi = (api: any) => {
    if (!api) return;
    setTotalImages(api.scrollSnapList().length);
    setCurrentImage(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrentImage(api.selectedScrollSnap() + 1);
    });
    api.on("reInit", () => {
      setTotalImages(api.scrollSnapList().length);
      setCurrentImage(api.selectedScrollSnap() + 1);
    });
  };
  
  const hasMultipleImages = project.images && project.images.length > 1;

  if (!project.images || project.images.length === 0) {
     return (
        <div className="relative w-full aspect-video rounded-md overflow-hidden mb-8 shadow-lg bg-muted max-w-2xl mx-auto flex items-center justify-center">
            <p className="text-muted-foreground">No images available for this project.</p>
        </div>
      );
  }

  return (
    <div className="mb-4 shadow-lg rounded-md overflow-hidden max-w-4xl mx-auto">
      <Carousel
        className="w-full"
        opts={{ loop: hasMultipleImages }}
        setApi={handleSetApi}
      >
        <CarouselContent>
          {project.images.map((image) => (
            <CarouselItem key={image.id}>
              <div className="relative w-full aspect-video bg-muted/30 rounded-md">
                <Image
                  src={image.url}
                  alt={`${project.title} - Image for ${image.id}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 60vw"
                  className="object-contain rounded-md"
                  data-ai-hint={image.hint || 'project image detail'}
                  priority={image.id === project.images[0].id}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {hasMultipleImages && (
          <>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-background/70 hover:bg-background text-foreground" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-background/70 hover:bg-background text-foreground" />
          </>
        )}
      </Carousel>
      {hasMultipleImages && (
        <div className="text-center mt-3 text-sm text-muted-foreground">
          <p>Image {currentImage} of {totalImages}</p>
        </div>
      )}
    </div>
  );
}

// Since Carousel needs to be a client component, we need a wrapper
"use client";
import { useState, useEffect } from 'react';
function ProjectDetailClientWrapper({ project }: { project: Project }) {
    return <ProjectCarousel project={project} />;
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
                <ProjectDetailClientWrapper project={project} />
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
