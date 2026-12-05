import { ArrowRight } from 'lucide-react';
import { siteData } from '../data/site-data';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { VoiceAgentSimulator } from '../components/ui/VoiceAgentSimulator';

export function VoiceAgent() {
  return (
    <section className="section-pad bg-pryonx-dark-bg">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest mb-4">
              AI Voice Agents
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Your phone shouldn't go unanswered.
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              PRYONX voice agents answer incoming calls, respond to customer questions,
              qualify leads, book appointments, collect details, and route calls that need
              a human — so missed calls stop becoming missed customers.
            </p>
            <Button href={siteData.googleFormUrl} size="lg">
              Build Your AI Agent
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Reveal>

          <Reveal delay={0.15}>
            <VoiceAgentSimulator />
            <p className="mt-3 text-center text-xs text-gray-500">
              Demo only — runs in your browser, no call is placed or received.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
