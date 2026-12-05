import { Hero } from '../sections/Hero';
import { CapabilitiesStrip } from '../sections/CapabilitiesStrip';
import { Intro } from '../sections/Intro';
import { ServicesGrid } from '../sections/ServicesGrid';
import { VoiceAgent } from '../sections/VoiceAgent';
import { WhatWeBuild } from '../sections/WhatWeBuild';
import { Automation } from '../sections/Automation';
import { Process } from '../sections/Process';
import { WhyPryonx } from '../sections/WhyPryonx';
import { Founder } from '../sections/Founder';
import { FoundingClients } from '../sections/FoundingClients';
import { Tech } from '../sections/Tech';
import { ProductsHighlight } from '../sections/ProductsHighlight';
import { FinalCta } from '../sections/FinalCta';

export function Home() {
  return (
    <div className="w-full overflow-x-hidden">
      <Hero />
      <CapabilitiesStrip />
      <Intro />
      <ServicesGrid />
      <VoiceAgent />
      <WhatWeBuild />
      <Automation />
      <Process />
      <WhyPryonx />
      <Founder />
      <FoundingClients />
      <Tech />
      <ProductsHighlight />
      <FinalCta />
    </div>
  );
}
