import { ArrowRight } from 'lucide-react';
import { siteData } from '../data/site-data';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { Card } from '../components/ui/Card';

export function FoundingClients() {
  return (
    <section className="section-pad bg-pryonx-surface">
      <div className="container-custom">
        <Reveal>
          <Card featured>
            <div className="max-w-2xl mx-auto text-center space-y-4">
              <p className="text-pryonx-red font-mono text-xs uppercase tracking-widest">
                Now forming · limited slots
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Founding Client Program
              </h2>
              <p className="text-gray-300 leading-relaxed">
                PRYONX is a founder-led startup taking on its first clients. Every project is
                scoped and delivered by our founder personally — and we publish verified
                case studies here as soon as the first projects go live.
              </p>
              <div className="pt-2">
                <Button href={siteData.googleFormUrl} size="lg">
                  Apply with your business problem
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
