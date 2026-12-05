import { siteData } from '../data/site-data';

export function CapabilitiesStrip() {
  return (
    <section className="py-8 border-y border-white/10 bg-pryonx-surface/60">
      <div className="container-custom">
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {siteData.capabilities.map((capability) => (
            <li
              key={capability}
              className="text-gray-400 font-mono text-xs tracking-wider uppercase"
            >
              {capability}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
