import { Link } from 'react-router-dom';
import { ArrowRight, Linkedin } from 'lucide-react';
import { siteData } from '../data/site-data';
import founderPhoto from '../assets/team/debadattaa-jena.jpg';
import { Reveal } from '../components/ui/Reveal';
import { Card } from '../components/ui/Card';

export function Founder() {
  return (
    <section className="section-pad bg-pryonx-dark-bg border-t border-white/10">
      <div className="container-custom">
        <Reveal>
          <Card>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <img
                src={founderPhoto}
                alt={`${siteData.founder.name} — ${siteData.founder.role} of PRYONX`}
                width={160}
                height={200}
                loading="lazy"
                className="w-32 h-40 md:w-40 md:h-52 object-cover rounded-xl border border-white/10 flex-shrink-0"
              />
              <div className="space-y-3 text-center md:text-left">
                <p className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest">
                  Founder-led
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Built by {siteData.founder.name}
                </h2>
                <p className="text-gray-300">
                  {siteData.founder.name} is {siteData.founder.role} — an AI &amp; ML developer
                  and Python full-stack engineer building practical, production-ready AI systems.
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 pt-1">
                  <Link
                    to="/team"
                    className="inline-flex items-center space-x-2 text-pryonx-cyan font-medium hover:opacity-80 transition-opacity"
                  >
                    <span>Meet the team</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={siteData.founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-gray-300 font-medium hover:text-pryonx-cyan transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
