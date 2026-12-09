import { Link } from 'react-router-dom';
import { ArrowRight, Phone, FileText, Search, Mic, LucideIcon } from 'lucide-react';
import { siteData } from '../data/site-data';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const iconMap: Record<string, LucideIcon> = { Phone, FileText, Search, Mic };

const colorMap: Record<string, string> = {
  'pryonx-red': 'bg-pryonx-red',
  'pryonx-cyan': 'bg-pryonx-cyan',
  'pryonx-teal': 'bg-pryonx-teal',
  'pryonx-blue': 'bg-pryonx-blue',
};

export function ProductsHighlight() {
  return (
    <section className="section-pad bg-pryonx-dark-bg">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            title="Our products"
            description="Software we build and sell ourselves — not just client work."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteData.products.map((product, i) => {
            const Icon = iconMap[product.icon] ?? Phone;
            const bg = colorMap[product.color] ?? 'bg-pryonx-cyan';
            return (
              <Reveal key={product.id} delay={i * 0.06} variant="scale">
                <Card className="h-full text-center">
                  <div className={`w-11 h-11 ${bg} rounded-lg flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">{product.name}</h3>
                  <p className="text-pryonx-cyan text-xs mb-3">{product.tagline}</p>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <Link
                    to={`/products#${product.id}`}
                    className="text-pryonx-cyan hover:text-white text-sm font-medium inline-flex items-center transition-colors"
                  >
                    Learn more <ArrowRight className="ml-1 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="text-center mt-12">
          <Button href="/products" variant="outline" size="lg">
            View all products
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
