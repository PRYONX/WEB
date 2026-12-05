import { siteData } from '../data/site-data';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/ui/Reveal';

export function Pricing() {
  return (
    <div className="w-full overflow-x-hidden">
      <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 bg-pryonx-dark-bg">
        <div className="container-custom">
          <Reveal className="max-w-3xl">
            <p className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest mb-4">Pricing</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 font-space-grotesk tracking-tight">
              One-time purchase. No subscription.
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl">
              PRYONX products are licensed once and run on your own machines.
              You own the software — there is no recurring fee and no cloud bill.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-pryonx-surface">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {siteData.products.map((product, i) => (
              <Reveal key={product.id} delay={i * 0.06} className="h-full">
                <Card className="h-full flex flex-col">
                  <h2 className="text-lg font-bold text-white mb-1">{product.name}</h2>
                  <p className="text-pryonx-cyan text-sm mb-3">{product.tagline}</p>
                  <p className="text-gray-400 text-sm mb-4 flex-grow">{product.description}</p>
                  <p className="text-white font-semibold mb-4">
                    [NEEDS REAL DATA: price] <span className="text-gray-500 font-normal text-sm">one-time</span>
                  </p>
                  <Button href={`/products/${product.id}`} variant="outline" size="sm">
                    Product details
                  </Button>
                </Card>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="text-center mt-14 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-3">Custom AI services</h2>
            <p className="text-gray-400 mb-6">
              Services (automation, custom AI, voice agents, consulting) are scoped per
              project. Share your problem on the form and we'll quote it directly —
              no packages, no tiers you don't need.
            </p>
            <Button href={siteData.googleFormUrl} size="lg">
              Request a quote
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
