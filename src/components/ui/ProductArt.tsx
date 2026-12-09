/**
 * Generative SVG product artwork — one scene per product, drawn in code.
 * No external images; crisp at any size, zero weight.
 */
export function ProductArt({ variant }: { variant: 'call' | 'doc' | 'cloud' | 'meet' }) {
  const common = 'w-full h-auto';

  if (variant === 'call') {
    // Voice waveform inside a sealed ring — on-prem call agent
    return (
      <svg viewBox="0 0 400 240" className={common} role="img" aria-label="AI call agent artwork">
        <rect width="400" height="240" fill="#0F172A" />
        <circle cx="200" cy="120" r="86" fill="none" stroke="#00B4D8" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="200" cy="120" r="64" fill="none" stroke="#00B4D8" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 6" />
        {Array.from({ length: 24 }).map((_, i) => {
          const h = 12 + Math.abs(Math.sin(i * 0.9)) * 52;
          return <rect key={i} x={92 + i * 9} y={120 - h / 2} width="4" height={h} rx="2" fill="#00B4D8" opacity={0.85 - (i % 5) * 0.12} />;
        })}
        <circle cx="200" cy="120" r="10" fill="#E63946" />
      </svg>
    );
  }
  if (variant === 'doc') {
    // Document with conversion arrows — offline converter
    return (
      <svg viewBox="0 0 400 240" className={common} role="img" aria-label="Offline document converter artwork">
        <rect width="400" height="240" fill="#0F172A" />
        <rect x="60" y="50" width="90" height="120" rx="8" fill="#1E293B" stroke="#00B4D8" strokeOpacity="0.5" />
        <rect x="70" y="65" width="50" height="6" rx="3" fill="#64748B" />
        <rect x="70" y="80" width="70" height="6" rx="3" fill="#475569" />
        <rect x="70" y="95" width="60" height="6" rx="3" fill="#475569" />
        <rect x="70" y="110" width="66" height="6" rx="3" fill="#475569" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${165 + i * 12} 100 q10 -14 20 0`} fill="none" stroke="#00B4D8" strokeWidth="2.5" />
        ))}
        <rect x="250" y="50" width="90" height="120" rx="8" fill="#1E293B" stroke="#00B4D8" strokeOpacity="0.8" />
        <rect x="260" y="65" width="50" height="6" rx="3" fill="#00B4D8" opacity="0.7" />
        <rect x="260" y="80" width="70" height="6" rx="3" fill="#334155" />
        <rect x="260" y="95" width="60" height="6" rx="3" fill="#334155" />
        <rect x="260" y="110" width="66" height="6" rx="3" fill="#334155" />
        <text x="200" y="210" textAnchor="middle" fill="#64748B" fontSize="12" fontFamily="monospace">OFFLINE · NO CLOUD</text>
      </svg>
    );
  }
  if (variant === 'cloud') {
    // Layered extraction — document → fields, zero-cloud
    return (
      <svg viewBox="0 0 400 240" className={common} role="img" aria-label="Document extractor artwork">
        <rect width="400" height="240" fill="#0F172A" />
        <rect x="40" y="60" width="80" height="110" rx="8" fill="#1E293B" stroke="#2A9D8F" strokeOpacity="0.6" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="52" y={75 + i * 22} width={55 - i * 8} height="8" rx="4" fill="#475569" />
        ))}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M135 ${95 + i * 30} h30`} stroke="#2A9D8F" strokeWidth="2" strokeDasharray="5 4" />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="185" y={82 + i * 30} width="60" height="18" rx="9" fill="#0F172A" stroke="#2A9D8F" strokeOpacity="0.7" />
            <text x="215" y={95 + i * 30} textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="monospace">{['FIELD', 'CHECK', 'REPORT'][i]}</text>
          </g>
        ))}
        <path d="M270 95 h30 M270 125 h30 M270 155 h30" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
        <text x="200" y="212" textAnchor="middle" fill="#64748B" fontSize="12" fontFamily="monospace">EXTRACT · CHECK · ANALYZE</text>
      </svg>
    );
  }
  // meet — microphone + notes — meeting analyzer
  return (
    <svg viewBox="0 0 400 240" className={common} role="img" aria-label="Meeting analyzer artwork">
      <rect width="400" height="240" fill="#0F172A" />
      <rect x="160" y="30" width="80" height="110" rx="40" fill="#1E293B" stroke="#1D3557" strokeWidth="2" />
      <rect x="185" y="48" width="30" height="55" rx="15" fill="#1D3557" />
      <path d="M140 90 a60 60 0 0 0 120 0" fill="none" stroke="#1D3557" strokeWidth="3" />
      <rect x="60" y="150" width="280" height="60" rx="10" fill="#1E293B" stroke="#1D3557" strokeOpacity="0.6" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={85 + i * 20} cy="165" r="7" fill={['#E63946', '#00B4D8', '#2A9D8F'][i]} />
          <rect x={100 + i * 20} y="160" width={90 - i * 15} height="9" rx="4" fill="#334155" />
        </g>
      ))}
      <text x="200" y="222" textAnchor="middle" fill="#64748B" fontSize="12" fontFamily="monospace">RECORD · NOTES · SPEAKERWISE</text>
    </svg>
  );
}
