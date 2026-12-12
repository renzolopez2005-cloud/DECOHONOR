import { FloatingWhatsApp } from '../landing/FloatingWhatsApp';
import { AboutSection } from './AboutSection';
import { FaqSection } from './FaqSection';
import { GeoDefinitionSection } from './GeoDefinitionSection';
import { GuidesSection } from './GuidesSection';
import { ServicesSection } from './ServicesSection';
import { WebFooter } from './WebFooter';
import { WebHeader } from './WebHeader';
import { WebHeroSection } from './WebHeroSection';

interface WebPageProps {
  onNavigateToLanding: (href: string) => void;
}

export function WebPage({ onNavigateToLanding }: WebPageProps) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A]">
      <WebHeader onNavigateToLanding={onNavigateToLanding} />

      <main>
        <WebHeroSection onNavigateToLanding={onNavigateToLanding} />
        <GeoDefinitionSection />
        <ServicesSection onNavigateToLanding={onNavigateToLanding} />
        <GuidesSection onNavigateToLanding={onNavigateToLanding} />
        <FaqSection />
        <AboutSection onNavigateToLanding={onNavigateToLanding} />
      </main>

      <WebFooter onNavigateToLanding={onNavigateToLanding} />
      <FloatingWhatsApp />
    </div>
  );
}
