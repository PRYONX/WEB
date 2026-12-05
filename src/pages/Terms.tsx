import { Reveal } from '../components/ui/Reveal';
import { siteData } from '../data/site-data';

export function Terms() {
  return (
    <div className="w-full overflow-x-hidden">
      <section className="relative pt-36 pb-12 md:pt-44 md:pb-16 bg-pryonx-dark-bg">
        <div className="container-custom">
          <Reveal className="max-w-3xl">
            <p className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest mb-4">Legal</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 font-space-grotesk tracking-tight">
              Terms of Service
            </h1>
            <p className="text-gray-400 text-sm font-mono">[NEEDS REAL DATA: effective date and legal review]</p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-pryonx-surface">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto space-y-8">
            {[
              {
                title: 'Products & licenses',
                body: '[NEEDS REAL DATA: license grant, permitted use, restrictions, transferability for one-time purchases.]',
              },
              {
                title: 'Services engagements',
                body: '[NEEDS REAL DATA: statement of work, payment terms, IP ownership of deliverables, support boundaries.]',
              },
              {
                title: 'Acceptable use',
                body: '[NEEDS REAL DATA: prohibited uses, especially for AI voice and document products.]',
              },
              {
                title: 'Liability & warranties',
                body: '[NEEDS REAL DATA: disclaimer of warranties, liability cap — requires legal review.]',
              },
              {
                title: 'Contact',
                body: `Questions about these terms: ${siteData.contact.email}`,
              },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 0.04}>
                <div>
                  <h2 className="text-xl font-bold text-white mb-2">{s.title}</h2>
                  <p className="text-gray-400 leading-relaxed">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
