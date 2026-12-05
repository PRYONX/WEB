import { siteData } from '../data/site-data';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';

export function Process() {
  return (
    <section className="section-pad bg-pryonx-surface">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            title="How we work"
            description="A six-step process from first conversation to a running system."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteData.process.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.06}>
              <Card className="h-full">
                <span className="font-mono text-pryonx-cyan text-sm mb-3 block">{step.step}</span>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
