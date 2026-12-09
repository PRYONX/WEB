import { ArrowRight, Phone, FileText, Search, Mic, CheckCircle } from 'lucide-react';
import { siteData } from '../data/site-data';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ProductArt } from '../components/ui/ProductArt';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';

const iconMap: Record<string, LucideIcon> = {
  Phone,
  FileText,
  Search,
  Mic,
};

const colorMap: Record<string, { bg: string; text: string }> = {
  'pryonx-red': { bg: 'bg-pryonx-red', text: 'text-pryonx-red' },
  'pryonx-cyan': { bg: 'bg-pryonx-cyan', text: 'text-pryonx-cyan' },
  'pryonx-teal': { bg: 'bg-pryonx-teal', text: 'text-pryonx-teal' },
  'pryonx-blue': { bg: 'bg-pryonx-blue', text: 'text-pryonx-blue' },
};

export function Products() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* HERO */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 bg-pryonx-dark-bg">
        <div className="container-custom">
          <Reveal className="max-w-3xl">
            <p className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest mb-4">
              Products
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5 font-space-grotesk tracking-tight">
              Software we build and sell ourselves.
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl">
              Four products focused on privacy, offline operation, and running on
              your own infrastructure.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section id="products" className="section-pad bg-pryonx-surface scroll-mt-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {siteData.products.map((product, index) => {
              const Icon = iconMap[product.icon] || Phone;
              const colors = colorMap[product.color] || colorMap['pryonx-cyan'];

              const artMap: Record<string, 'call' | 'doc' | 'cloud' | 'meet'> = {
                'ai-call-agent': 'call', youdoc: 'doc', 'zero-cloud': 'cloud', 'meeting-analyzer': 'meet',
              };
              return (
                <Reveal key={product.id} delay={index * 0.06} className="h-full">
                  <Card featured={product.id === 'ai-call-agent'} className="h-full" id={product.id}>
                    <div className="rounded-lg overflow-hidden mb-4 -mx-6 -mt-6">
                      <ProductArt variant={artMap[product.id] ?? 'doc'} />
                    </div>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className={`inline-block px-3 py-1 ${colors.bg} text-white text-xs font-semibold rounded-full`}>
                        {product.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white">{product.name}</h3>
                    <p className="text-pryonx-cyan text-sm mb-3">{product.tagline}</p>
                    <p className="text-gray-400 mb-6">{product.description}</p>

                    <div className="space-y-2 mb-6">
                      {product.features.slice(0, 4).map((feature) => (
                        <div key={feature} className="flex items-start">
                          <CheckCircle className={`w-4 h-4 ${colors.text} mr-2 mt-0.5 flex-shrink-0`} />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button href={`/products/${product.id}`} variant="outline" size="sm" className="w-full">
                      Learn more
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="section-pad bg-pryonx-dark-bg border-t border-white/10">
        <div className="container-custom text-center">
          <Reveal className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Want one of these for your team?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Tell us which product fits your use case — or ask us to adapt one
              to your requirements.
            </p>
            <Button href={siteData.googleFormUrl} size="lg">
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
