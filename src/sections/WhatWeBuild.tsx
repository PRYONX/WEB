import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { siteData } from '../data/site-data';
import {
  Headphones, FileText, Brain, TrendingUp, Sparkles, BarChart3,
  MessageSquare, Workflow, Search, Cloud, Code, Phone, LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Headphones, FileText, Brain, TrendingUp, Sparkles, BarChart3,
  MessageSquare, Workflow, Search, Cloud, Code, Phone,
};

export function WhatWeBuild() {
  return (
    <section className="section-pad bg-pryonx-surface">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            title="What we can build"
            description="Twelve starting points — most projects start as something we haven't listed."
          />
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {siteData.solutions.map((solution, i) => {
            const Icon = iconMap[solution.icon] ?? Code;
            return (
              <Reveal key={solution.name} delay={(i % 4) * 0.05}>
                <div className="card-surface card-surface-hover h-full p-5">
                  <Icon className="w-5 h-5 text-pryonx-cyan mb-3" />
                  <p className="text-white font-medium text-sm">{solution.name}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
