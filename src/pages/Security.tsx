import { Reveal } from '../components/ui/Reveal';
import { Card } from '../components/ui/Card';
import { siteData } from '../data/site-data';
import { Button } from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';

function OfflineDiagram() {
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label="Diagram: your data stays on your machine, processed locally with no external API calls">
      {/* Customer machine */}
      <rect x="20" y="60" width="220" height="100" rx="10" fill="#0F172A" stroke="#00B4D8" strokeOpacity="0.5" />
      <text x="130" y="95" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="600">Your machine</text>
      <text x="130" y="118" textAnchor="middle" fill="#9CA3AF" fontSize="11">Documents · Calls · Meetings</text>
      <text x="130" y="136" textAnchor="middle" fill="#9CA3AF" fontSize="11">Local model — runs offline</text>

      {/* PRYONX product */}
      <rect x="300" y="60" width="200" height="100" rx="10" fill="#0F172A" stroke="#E63946" strokeOpacity="0.5" />
      <text x="400" y="95" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="600">PRYONX software</text>
      <text x="400" y="118" textAnchor="middle" fill="#9CA3AF" fontSize="11">Processes data locally</text>
      <text x="400" y="136" textAnchor="middle" fill="#9CA3AF" fontSize="11">No data leaves this box</text>

      {/* External APIs — blocked */}
      <rect x="560" y="60" width="60" height="100" rx="10" fill="#0F172A" stroke="#374151" strokeDasharray="4 4" />
      <text x="590" y="95" textAnchor="middle" fill="#6B7280" fontSize="11">Cloud</text>
      <text x="590" y="112" textAnchor="middle" fill="#6B7280" fontSize="11">APIs</text>

      {/* Arrows */}
      <line x1="240" y1="110" x2="296" y2="110" stroke="#00B4D8" strokeWidth="2" />
      <polygon points="296,110 288,105 288,115" fill="#00B4D8" />
      <line x1="500" y1="110" x2="556" y2="110" stroke="#374151" strokeWidth="2" strokeDasharray="5 5" />
      <line x1="540" y1="98" x2="580" y2="122" stroke="#E63946" strokeWidth="2.5" />
      <line x1="580" y1="98" x2="540" y2="122" stroke="#E63946" strokeWidth="2.5" />
      <text x="528" y="90" textAnchor="middle" fill="#E63946" fontSize="10">never called</text>
    </svg>
  );
}

export function Security() {
  return (
    <div className="w-full overflow-x-hidden">
      <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 bg-pryonx-dark-bg">
        <div className="container-custom">
          <Reveal className="max-w-3xl">
            <p className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest mb-4">Security</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 font-space-grotesk tracking-tight">
              Your data stays on your machine.
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl">
              PRYONX products are built for offline and on-premises operation.
              Documents, calls, and meetings are processed locally — they are not
              sent to external APIs or our servers.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-pryonx-surface">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <Reveal>
              <OfflineDiagram />
            </Reveal>
            <Reveal delay={0.1}>
              <Card>
                <h2 className="text-xl font-bold text-white mb-4">How it works</h2>
                <ul className="space-y-3 text-gray-300 text-sm">
                  <li>• The software runs on hardware you own or control.</li>
                  <li>• Processing happens locally — models and files never leave your network.</li>
                  <li>• No external API calls are required for core features. [NEEDS REAL DATA: confirm per-product exceptions]</li>
                  <li>• You decide what data exists where — we don't get a copy.</li>
                </ul>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-pryonx-dark-bg">
        <div className="container-custom">
          <Reveal className="max-w-2xl mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Per-product notes</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {siteData.products.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06}>
                <Card className="h-full">
                  <h3 className="text-lg font-bold text-white mb-2">{p.name}</h3>
                  <p className="text-gray-400 text-sm">
                    {p.id === 'ai-call-agent' && 'Runs 100% on your local infrastructure. Call audio is processed on-premises.'}
                    {p.id === 'youdoc' && 'Fully offline document conversion. No internet or cloud involved.'}
                    {p.id === 'zero-cloud' && 'Document extraction runs locally — "zero cloud" by design.'}
                    {p.id === 'meeting-analyzer' && 'Records and processes meetings on the Android device.'}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="text-center mt-12">
            <Button href="/contact" size="lg">
              Ask a security question
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
