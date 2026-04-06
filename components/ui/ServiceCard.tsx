'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  number: string;
  Icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

export default function ServiceCard({ number, Icon, title, description, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -12, transition: { duration: 0.3 } }}
      className="relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-[0_25px_70px_rgba(195,165,115,0.25)] transition-all duration-500 group border border-brand-gold/20 overflow-hidden"
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Number Badge */}
      <div className="absolute top-6 right-6 text-5xl font-extrabold text-brand-gold opacity-10 group-hover:opacity-20 transition-opacity">
        {number}
      </div>
      
      <div className="relative z-10">
        {/* Icon with circular background */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.3 }}
          className="w-16 h-16 bg-gradient-to-br from-brand-gold/20 to-brand-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-brand-gold/20"
        >
          <Icon className="w-8 h-8 text-brand-gold" strokeWidth={1.5} />
        </motion.div>
        
        <h3 className="text-2xl font-bold text-brand-dark mb-4 group-hover:text-brand-gold transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-brand-dark/70 leading-relaxed text-base">
          {description}
        </p>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 right-0 h-1 w-0 bg-gradient-to-l from-brand-gold to-brand-gold/50 group-hover:w-full transition-all duration-500 rounded-full"></div>
      </div>
    </motion.div>
  );
}
