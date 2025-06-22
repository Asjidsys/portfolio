
import { Container } from '@/components/shared/Container';
import { ScrollAnimationWrapper } from '@/components/shared/ScrollAnimationWrapper';
import { Header } from '@/components/shared/Header';
import { Footer } from '@/components/shared/Footer';
import { ProjectCard } from '@/components/shared/ProjectCard';
import { readDb } from '@/lib/db';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const { siteInfo } = await readDb();
  return {
    title: `Project Gallery | ${siteInfo.websiteName}`,
    description: `Browse the project gallery for Atif's Universe. Discover a collection of work in web development, design, and more.`,
  };
}


export default async function ProjectsPage() {
  const dbData = await readDb();

  return (
    <>
      <Header navItems={dbData.navigation} siteName={dbData.siteInfo.websiteName} />
      <main className="flex-grow">
        <section id="projects-gallery" className="py-16 md:py-24 bg-secondary/10">
          <Container>
            <ScrollAnimationWrapper>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-center mb-12">
                Project <span className="text-primary">Gallery</span>
              </h2>
              <p className="text-center text-lg text-muted-foreground max-w-2xl mx-auto mb-16">
                Browse through a collection of my work. Click on any project to see more details.
              </p>
            </ScrollAnimationWrapper>

            {dbData.projects.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {dbData.projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground text-lg">No projects available at the moment. Check back soon!</p>
            )}
          </Container>
        </section>
      </main>
      <Footer contactInfo={dbData.contact} />
    </>
  );
}
