import { ArrowRight } from 'lucide-react';
import { siteData } from '../data/site-data';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';

export function FinalCta() {
  return (
    <section className="section-pad bg-pryonx-surface border-t border-white/10">
      <div className="container-custom text-center">
        <Reveal className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Tell us the problem. We'll figure out the solution.
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Share your business challenge through the form — every request is read
            personally before we reply.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={siteData.googleFormUrl} size="lg">
              {siteData.cta.primary}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Contact details
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
