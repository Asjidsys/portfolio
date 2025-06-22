
import { Header } from '@/components/shared/Header';
import { Footer } from '@/components/shared/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { AIProjectIdeaGeneratorSection } from '@/components/sections/AIProjectIdeaGeneratorSection';
import { AISkillExplainerSection } from '@/components/sections/AISkillExplainerSection';
import { AIGraphicDesignToolSection } from '@/components/sections/AIGraphicDesignToolSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ATIF_PORTFOLIO_DESCRIPTION } from '@/data/constants';
import { readDb } from '@/lib/db';

export default async function Home() {
  const db = await readDb();

  return (
    <>
      <Header navItems={db.navigation} siteName={db.siteInfo.websiteName} />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection content={db.about} />
        <ServicesSection services={db.services} />
        <ProjectsSection projects={db.projects.slice(0, 3)} />
        <TestimonialsSection testimonials={db.testimonials} />
        <AIProjectIdeaGeneratorSection atifPortfolioDescription={ATIF_PORTFOLIO_DESCRIPTION} />
        <AISkillExplainerSection atifPortfolioDescription={ATIF_PORTFOLIO_DESCRIPTION} />
        <AIGraphicDesignToolSection atifPortfolioDescription={ATIF_PORTFOLIO_DESCRIPTION} />
        <ContactSection contactInfo={db.contact} />
      </main>
      <Footer contactInfo={db.contact} />
    </>
  );
}
