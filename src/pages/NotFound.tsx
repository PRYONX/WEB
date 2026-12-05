import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';

export function NotFound() {
  return (
    <div className="w-full overflow-x-hidden">
      <section className="section-pad bg-pryonx-dark-bg flex items-center">
        <div className="container-custom text-center">
          <Reveal className="max-w-xl mx-auto">
            <p className="font-mono text-pryonx-cyan text-sm mb-4">404</p>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              This page doesn't exist.
            </h1>
            <p className="text-gray-400 text-lg mb-8">
              The link may be old or mistyped. Head back home or reach out —
              we're happy to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Home
              </Button>
              <Button href="/contact" variant="outline">
                Contact Us
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
