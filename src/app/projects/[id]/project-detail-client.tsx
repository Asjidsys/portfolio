
"use client";

import Link from 'next/link';
import { Container } from '@/components/shared/Container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { ScrollAnimationWrapper } from '@/components/shared/ScrollAnimationWrapper';
import { ProjectCarousel } from '@/components/shared/ProjectCarousel';
import type { Project } from '@/data/constants';

// This component contains all the interactive parts of the page
export function ProjectDetailClientWrapper({ project }: { project: Project }) {
  return (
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
  );
}
