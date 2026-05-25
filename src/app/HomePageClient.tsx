'use client';

import type { SiteContent } from '@/types/site-content';
import HeaderFooter from '@/components/shares/header-footer';
import SiteThemeStyles from '@/components/SiteThemeStyles';
import HeroSlider from '@/components/sections/HeroSlider';
import Services from '@/components/sections/Services';
import Callout from '@/components/sections/Callout';
import About from '@/components/sections/About';
import Team from '@/components/sections/Team';
import Activities from '@/components/sections/Activities';
import Gallery from '@/components/sections/Gallery';
import Contact from '@/components/sections/Contact';
import Career from '@/components/sections/Career';
import { TourBookingProvider } from '@/context/TourBookingContext';

interface HomePageClientProps {
  content: SiteContent;
}

export default function HomePageClient({ content }: HomePageClientProps) {
  return (
    <>
      <SiteThemeStyles theme={content.theme} />
      <TourBookingProvider>
        <HeaderFooter footer={content.footer}>
          <HeroSlider content={content.hero} />
          <Services content={content.services} />
          <Callout content={content.callout} />
          <About content={content.about} />
          <Team content={content.team} />
          <Activities content={content.activities} />
          <Gallery content={content.gallery} />
          <Contact content={content.contact} />
          {content.career.enabled && <Career content={content.career} />}
        </HeaderFooter>
      </TourBookingProvider>
    </>
  );
}
