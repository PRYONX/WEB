import { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteData } from '../data/site-data';
import { Button } from '../components/ui/Button';

/** Stagger helper for the CSS-driven hero entrance. */
const delay = (seconds: number) => ({ '--hero-delay': `${seconds}s` }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative flex min-h-[80vh] w-full items-center overflow-hidden pb-20 pt-28 sm:pt-32">
      <div className="hero-ambient pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="hero-orb hero-orb-cyan" />
        <div className="hero-orb hero-orb-red" />
        <div className="hero-grid-bg" />
        <div className="hero-vignette" />
      </div>

      <div className="container-custom relative z-10 w-full">
        <div className="max-w-3xl">
          <p
            data-hero=""
            style={delay(0)}
            className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest mb-6"
          >
            Custom AI · Automation · Products · Voice Agents
          </p>

          <h1
            data-hero=""
            style={delay(0.1)}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white mb-6 leading-[1.05] font-space-grotesk tracking-tight"
          >
            {siteData.tagline}
          </h1>

          <p
            data-hero=""
            style={delay(0.25)}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
          >
            PRYONX designs and builds AI systems around a specific business problem —
            automation, custom applications, voice agents, and products that run in production.
          </p>

          <div data-hero="" style={delay(0.4)} className="flex flex-col sm:flex-row gap-4">
            <Button href={siteData.googleFormUrl} size="lg">
              {siteData.cta.primary}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button href={siteData.googleFormUrl} variant="outline" size="lg">
              Get a free AI assessment
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
