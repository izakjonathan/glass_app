'use client';

import { motion } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';

type LiquidGlassProps = {
  children: ReactNode;
  className?: string;
  compact?: boolean;
  glow?: 'soft' | 'strong';
};

export function LiquidGlass({ children, className = '', compact = false, glow = 'soft' }: LiquidGlassProps) {
  const style = {
    '--glass-pad': compact ? '12px' : '20px',
    '--glass-glow': glow === 'strong' ? '0.82' : '0.56',
  } as CSSProperties;

  return (
    <motion.div
      className={`liquidGlass ${className}`}
      style={style}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 520, damping: 36, mass: 0.6 }}
    >
      <div className="glassRefract" />
      <div className="glassTint" />
      <div className="glassRim" />
      <div className="glassShine" />
      <div className="glassContent">{children}</div>
    </motion.div>
  );
}

export function LiquidButton({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <LiquidGlass compact glow={active ? 'strong' : 'soft'} className={active ? 'buttonGlass active' : 'buttonGlass'}>
      {children}
    </LiquidGlass>
  );
}
