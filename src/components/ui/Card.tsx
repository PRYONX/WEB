import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { usePointerTilt } from '../../hooks/usePointerTilt';

interface CardProps {
  children: ReactNode;
  className?: string;
  featured?: boolean;
  onClick?: () => void;
  id?: string;
}

export function Card({ children, className = '', featured = false, onClick, id }: CardProps) {
  const tiltRef = usePointerTilt<HTMLDivElement>({ max: 5 });
  const variantStyles = featured
    ? 'bg-gradient-to-br from-pryonx-surface to-pryonx-surface-light border-2 border-pryonx-red/60 hover:border-pryonx-red/80 hover:shadow-xl hover:shadow-pryonx-red/10'
    : 'bg-pryonx-surface border border-white/10 hover:border-pryonx-cyan/40 hover:shadow-xl hover:shadow-pryonx-cyan/5';

  return (
    <motion.div
      ref={tiltRef}
      id={id}
      className={`card-motion group relative rounded-xl p-6 transition-[border-color,box-shadow] duration-300 scroll-mt-24 ${variantStyles} ${className}`}
      onClick={onClick}
      whileHover={onClick ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
    >
      {children}
    </motion.div>
  );
}
