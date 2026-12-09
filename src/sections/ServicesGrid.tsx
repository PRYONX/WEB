import { Link } from 'react-router-dom';
import { ArrowRight, Workflow, Brain, Code, Phone, Lightbulb, LucideIcon } from 'lucide-react';
import { siteData } from '../data/site-data';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';

const iconById: Record<string, LucideIcon> = {
  'ai-automation': Workflow,
  'custom-ai': Brain,
  'ai-products': Code,
  'ai-voice': Phone,
  'ai-consulting': Lightbulb,
};

export function ServicesGrid() {
  return (
    <section className="section-pad bg-pryonx-surface">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            title="What we do"
            description="Five ways we work with businesses — from a single automation to a full custom platform."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteData.services.map((service, i) => {
            const Icon = iconById[service.id] ?? Workflow;
            return (
              <Reveal key={service.id} delay={i * 0.06} className="h-full">
                <Card className="h-full flex flex-col">
                  <Icon className="w-6 h-6 text-pryonx-cyan mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 flex-grow">{service.description}</p>
                  <ul className="space-y-1.5 mb-5">
                    {service.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="text-sm text-gray-500 flex items-center">
                        <span className="w-1 h-1 rounded-full bg-pryonx-cyan/60 mr-2.5" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-pryonx-cyan hover:text-white text-sm font-medium inline-flex items-center transition-colors"
                  >
                    Details <ArrowRight className="ml-1 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
