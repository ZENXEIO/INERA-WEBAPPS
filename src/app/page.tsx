import { Hero } from '@/components/sections/hero';
import { VideoSection } from '@/components/sections/video';
import { PrototypeSection } from '@/components/sections/prototype';
import { InfoAccordion } from '@/components/sections/info-accordion';

export default function Home() {
  return (
    <>
      <Hero />
      <InfoAccordion />
      <VideoSection />
      <PrototypeSection />
    </>
  );
}
