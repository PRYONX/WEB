import { ArrowRight, CheckCircle, Workflow, Brain, Code, Phone, Zap, Lightbulb, LucideIcon } from 'lucide-react';
import { siteData } from '../data/site-data';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/ui/Reveal';

const iconMap: Record<string, LucideIcon> = {
  Workflow,
  Brain,
  Code,
  Phone,
  Zap,
  Lightbulb,
};

const accentMap: Record<string, { icon: string; check: string }> = {
  'pryonx-cyan': { icon: 'bg-pryonx-cyan', check: 'text-pryonx-cyan' },
  'pryonx-red': { icon: 'bg-pryonx-red', check: 'text-pryonx-red' },
  'pryonx-teal': { icon: 'bg-pryonx-teal', check: 'text-pryonx-teal' },
  'pryonx-blue': { icon: 'bg-pryonx-blue', check: 'text-pryonx-blue' },
};

export function Services() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* HERO */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 bg-pryonx-dark-bg">
        <div className="container-custom">
          <Reveal className="max-w-3xl">
            <p className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest mb-4">
              Services
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5 font-space-grotesk tracking-tight">
              AI solutions built around your requirements.
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl">
              Six ways we work with businesses — from automating one workflow to
              building a complete AI product.
            </p>
          </Reveal>
        </div>
      </section>

      {siteData.services.map((service, index) => {
        const Icon = iconMap[service.icon] ?? Workflow;
        const accent = accentMap[service.accent] ?? accentMap['pryonx-cyan'];
        const flip = index % 2 === 1;
        const bg = index % 2 === 0 ? 'bg-pryonx-surface' : 'bg-pryonx-dark-bg';

        return (
          <section
            key={service.id}
            id={service.id}
            className={`section-pad ${bg} scroll-mt-24`}
          >
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <Reveal className={flip ? 'lg:order-2' : ''}>
                  <div className="flex items-center mb-6">
                    <div className={`w-14 h-14 ${accent.icon} rounded-xl flex items-center justify-center mr-4`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-gray-300 text-lg mb-4">{service.body}</p>
                  <ul className="space-y-3 mb-8">
                    {service.capabilities.map((capability) => (
                      <li key={capability} className="flex items-start">
                        <CheckCircle className={`w-5 h-5 ${accent.check} mr-3 mt-0.5 flex-shrink-0`} />
                        <span className="text-gray-300 text-sm">{capability}</span>
                      </li>
                    ))}
                  </ul>
                  <Button href={siteData.googleFormUrl}>
                    {service.cta}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Reveal>

                <Reveal delay={0.15} className={flip ? 'lg:order-1' : ''}>
                  <Card className="h-full">
                    <h3 className="text-lg font-bold text-white mb-4">What it solves</h3>
                    <ul className="space-y-3">
                      {service.solves.map((item) => (
                        <li key={item} className="text-gray-400 text-sm flex items-start">
                          <span className={`w-1.5 h-1.5 rounded-full ${accent.icon} mt-1.5 mr-3 flex-shrink-0`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="section-pad bg-pryonx-surface border-t border-white/10">
        <div className="container-custom text-center">
          <Reveal className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Not sure which service fits?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Describe the problem on the form — we'll recommend the right approach.
            </p>
            <Button href={siteData.googleFormUrl} size="lg">
              Start Your AI Project
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
