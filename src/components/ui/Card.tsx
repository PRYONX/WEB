import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  featured?: boolean;
  onClick?: () => void;
  id?: string;
}

export function Card({ children, className = '', featured = false, onClick, id }: CardProps) {
  const variantStyles = featured
    ? 'bg-gradient-to-br from-pryonx-surface to-pryonx-surface-light border-2 border-pryonx-red/60'
    : 'bg-pryonx-surface border border-white/10';

  return (
    <motion.div
      id={id}
      className={`relative rounded-xl p-6 transition-colors duration-200 scroll-mt-24 ${variantStyles} ${className}`}
      onClick={onClick}
      whileHover={onClick ? { y: -2 } : undefined}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
