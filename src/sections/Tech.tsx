import { Brain, Workflow, Cpu } from 'lucide-react';
import { siteData } from '../data/site-data';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { LucideIcon } from 'lucide-react';

const groups: { title: string; icon: LucideIcon; items: string[] }[] = [
  { title: 'AI & intelligence', icon: Brain, items: siteData.technology.ai },
  { title: 'Automation', icon: Workflow, items: siteData.technology.automation },
  { title: 'Software', icon: Cpu, items: siteData.technology.software },
];

export function Tech() {
  return (
    <section className="section-pad bg-pryonx-surface">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            title="Technology we work with"
            description="We pick tools per project — this is the stack we reach for most."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08}>
              <Card className="h-full">
                <div className="flex items-center mb-4">
                  <group.icon className="w-5 h-5 text-pryonx-cyan mr-3" />
                  <h3 className="text-lg font-bold text-white">{group.title}</h3>
                </div>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-gray-400 border-b border-white/5 pb-2 last:border-0 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
