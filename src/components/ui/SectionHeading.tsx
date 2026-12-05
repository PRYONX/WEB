interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl mb-12 md:mb-16">
      {eyebrow && (
        <p className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
      {description && <p className="text-gray-400 text-lg">{description}</p>}
    </div>
  );
}
