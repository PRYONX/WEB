import { siteData } from '../data/site-data';

function CapabilityList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {siteData.capabilities.map((capability) => (
        <li
          key={capability}
          className="flex items-center gap-3 whitespace-nowrap text-gray-400 font-mono text-xs tracking-wider uppercase"
        >
          <span className="h-1 w-1 rounded-full bg-pryonx-cyan/60" />
          {capability}
        </li>
      ))}
    </ul>
  );
}

export function CapabilitiesStrip() {
  return (
    <section className="py-8 border-y border-white/10 bg-pryonx-surface/60 overflow-hidden">
      <div className="container-custom">
        <div className="marquee">
          <div className="marquee-track">
            <CapabilityList />
            <CapabilityList hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
