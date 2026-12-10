import { AboutSection } from '../components/AboutSection';
import { CleanDataRoomSection } from '../components/CleanDataRoomSection';
import { ContactSection } from '../components/ContactSection';
import { DifferentiatorsSection } from '../components/DifferentiatorsSection';
import { EcosystemSection } from '../components/EcosystemSection';
import { Hero } from '../components/Hero';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { ScaleSection } from '../components/ScaleSection';
import { SectorsSection } from '../components/SectorsSection';
import { SolutionsSection } from '../components/SolutionsSection';

interface HomePageProps {
  onOpenContact: (solution?: string) => void;
  preselectedSolution: string | null;
}

export function HomePage({ onOpenContact, preselectedSolution }: HomePageProps) {
  return (
    <main>
      <Hero onOpenContact={() => onOpenContact()} />
      <ScaleSection />
      <HowItWorksSection />
      <DifferentiatorsSection />
      <SolutionsSection onSelectSolutionForContact={(name) => onOpenContact(name)} />
      <CleanDataRoomSection />
      <SectorsSection onOpenContact={() => onOpenContact()} />
      <AboutSection />
      <EcosystemSection />
      <ContactSection preselectedSolution={preselectedSolution} />
    </main>
  );
}
