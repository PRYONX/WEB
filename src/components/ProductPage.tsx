import { ArrowRight, CheckCircle } from 'lucide-react';
import { siteData } from '../data/site-data';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/ui/Reveal';
import { NotFound } from '../pages/NotFound';

export interface ProductDetail {
  id: string;
  os: string;
  requirements: string;
  includes: string[];
  price: string;
}

// Real specs/pricing must come from the owner — see TODO-FOR-OWNER.md
const details: Record<string, ProductDetail> = {
  'ai-call-agent': {
    id: 'ai-call-agent',
    os: 'Windows / Linux server (on-premises)',
    requirements: '[NEEDS REAL DATA: CPU, RAM, GPU requirements]',
    includes: [
      'On-premises AI call agent software',
      'Setup and configuration support',
      'Voice training for your business',
      'Documentation and handover',
    ],
    price: '[NEEDS REAL DATA: one-time price]',
  },
  youdoc: {
    id: 'youdoc',
    os: 'Windows / macOS desktop',
    requirements: '[NEEDS REAL DATA: OS versions, RAM]',
    includes: [
      'Offline document converter license',
      'PDF and Office format support',
      'Batch processing',
      'Lifetime license — no subscription',
    ],
    price: '[NEEDS REAL DATA: one-time price]',
  },
  'zero-cloud': {
    id: 'zero-cloud',
    os: 'Windows desktop',
    requirements: '[NEEDS REAL DATA: OS versions, RAM]',
    includes: [
      'Document extractor — choose Lite, Standard, or Pro',
      'Lite: extraction only',
      'Standard/Pro: extraction + rule checking + analysis',
      'Lifetime license — no subscription',
    ],
    price: '[NEEDS REAL DATA: per-tier pricing]',
  },
  'meeting-analyzer': {
    id: 'meeting-analyzer',
    os: 'Android',
    requirements: '[NEEDS REAL DATA: Android version, RAM]',
    includes: [
      'Meeting recording',
      'Automatic notes from conversation',
      'Person-wise attribution',
      'Export to document formats',
    ],
    price: '[NEEDS REAL DATA: one-time price or Play Store listing]',
  },
};

export function ProductPage({ productId }: { productId: string }) {
  const product = siteData.products.find((p) => p.id === productId);
  const detail = details[productId];

  if (!product || !detail) return <NotFound />;

  return (
    <div className="w-full overflow-x-hidden">
      {/* HERO */}
      <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 bg-pryonx-dark-bg">
        <div className="container-custom">
          <Reveal className="max-w-3xl">
            <p className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest mb-4">
              <a href="/products" className="hover:text-white transition-colors">Products</a>
              {' / '}{product.name}
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 font-space-grotesk tracking-tight">
              {product.name}
            </h1>
            <p className="text-pryonx-cyan text-lg mb-4">{product.tagline}</p>
            <p className="text-gray-300 text-lg max-w-2xl">{product.description}</p>
          </Reveal>
        </div>
      </section>

      {/* DETAILS */}
      <section className="section-pad bg-pryonx-surface">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <Reveal>
              <Card className="h-full">
                <h2 className="text-xl font-bold text-white mb-5">What's included</h2>
                <ul className="space-y-3">
                  {detail.includes.map((item) => (
                    <li key={item} className="flex items-start text-gray-300">
                      <CheckCircle className="w-5 h-5 text-pryonx-cyan mr-3 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>

            <Reveal delay={0.1}>
              <Card className="h-full">
                <h2 className="text-xl font-bold text-white mb-5">Platform &amp; requirements</h2>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-gray-500 font-mono text-xs uppercase tracking-wider mb-1">Runs on</dt>
                    <dd className="text-gray-200">{detail.os}</dd>
                  </div>
                  <div>
                    <dt className="text-gray-500 font-mono text-xs uppercase tracking-wider mb-1">Requirements</dt>
                    <dd className="text-gray-200">{detail.requirements}</dd>
                  </div>
                  <div>
                    <dt className="text-gray-500 font-mono text-xs uppercase tracking-wider mb-1">Purchase</dt>
                    <dd className="text-gray-200">{detail.price} — one-time, no subscription</dd>
                  </div>
                </dl>
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-sm text-gray-400 mb-4">
                    [NEEDS REAL DATA: product screenshot or demo clip goes here]
                  </p>
                  <Button href="/contact" size="lg">
                    Buy {product.name}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section-pad bg-pryonx-dark-bg">
        <div className="container-custom">
          <Reveal className="max-w-2xl mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Key features</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.features.map((feature, i) => (
              <Reveal key={feature} delay={i * 0.05}>
                <div className="card-surface card-surface-hover p-4">
                  <p className="text-gray-200 text-sm">{feature}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
