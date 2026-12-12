import { useState } from 'react';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { HeroSection } from './HeroSection';
import { LandingFooter } from './LandingFooter';
import { LandingHeader } from './LandingHeader';
import { PackagesSection } from './PackagesSection';
import { QuoteFormSection } from './QuoteFormSection';
import { SocialProofSection } from './SocialProofSection';
import { StorytellingSection } from './StorytellingSection';
import type { PackageId, PaintingPackage } from './types';

interface LandingPageProps {
  onNavigateToWeb?: () => void;
}

export function LandingPage({ onNavigateToWeb }: LandingPageProps) {
  const [selectedPackageId, setSelectedPackageId] = useState<PackageId>('estandar');

  const scrollToQuote = () => {
    const element = document.getElementById('cotizar');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPackage = (pkg: PaintingPackage) => {
    setSelectedPackageId(pkg.id);
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A]">
      <LandingHeader onQuoteClick={scrollToQuote} onNavigateToWeb={onNavigateToWeb} />

      <main>
        <HeroSection onStartQuote={scrollToQuote} />
        <StorytellingSection />
        <PackagesSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />
        <SocialProofSection />
        <QuoteFormSection
          selectedPackageId={selectedPackageId}
          onChangePackageId={setSelectedPackageId}
        />
      </main>

      <LandingFooter onNavigateToWeb={onNavigateToWeb} />
      <FloatingWhatsApp />
    </div>
  );
}
