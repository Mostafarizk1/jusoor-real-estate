'use client';

import { motion } from 'framer-motion';

interface SectionTitleProps {
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
}

export default function SectionTitle({ children, subtitle, className = '' }: SectionTitleProps) {
  return (
    <div className={`text-center mb-16 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark mb-4">
          {children}
        </h2>
        
        {/* Decorative element */}
        <div className="flex items-center justify-center gap-2 mt-3">
          <div className="w-10 h-px bg-brand-gold"></div>
          <div className="w-1.5 h-1.5 bg-brand-gold transform rotate-45"></div>
          <div className="w-10 h-px bg-brand-gold"></div>
        </div>
      </motion.div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg text-brand-dark/70 mt-6"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
