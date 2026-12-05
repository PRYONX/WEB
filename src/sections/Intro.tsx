import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Zap, Brain, Code, Workflow, LucideIcon } from 'lucide-react';

const steps: { label: string; icon: LucideIcon; detail: string }[] = [
  { label: 'Business problem', icon: Zap, detail: 'You describe the problem, not the technology.' },
  { label: 'Analysis', icon: Brain, detail: 'We check whether AI is even the right tool.' },
  { label: 'Architecture', icon: Code, detail: 'A concrete technical plan before any code.' },
  { label: 'Custom solution', icon: Workflow, detail: 'Built, integrated, and handed over.' },
];

export function Intro() {
  return (
    <section className="section-pad bg-pryonx-dark-bg">
      <div className="container-custom">
        <Reveal className="max-w-3xl mb-14">
          <SectionHeading
            title="AI built around the problem, not the trend."
            description="PRYONX does not apply AI everywhere. We start with the business problem and decide whether AI, automation, or plain software is the right answer."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <Reveal key={step.label} delay={i * 0.08}>
              <Card className="h-full">
                <step.icon className="w-6 h-6 text-pryonx-cyan mb-4" />
                <h3 className="text-white font-semibold mb-2">{step.label}</h3>
                <p className="text-gray-400 text-sm">{step.detail}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
