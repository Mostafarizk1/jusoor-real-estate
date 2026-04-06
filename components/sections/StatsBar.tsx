'use client';

import { motion } from 'framer-motion';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const stats = [
  { value: 50, suffix: '+', label: 'مشروع منجز' },
  { value: 200, suffix: '+', label: 'عميل راضٍ' },
  { value: 15, suffix: '+', label: 'سنة خبرة' },
  { value: 8, suffix: '+', label: 'مناطق مغطاة' },
];

export default function StatsBar() {
  return (
    <section className="bg-brand-dark py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <div className="mb-3">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-white text-lg font-bold" style={{ color: '#ffffff' }}>{stat.label}</p>
              
              {index < stats.length - 1 && (
                <div className="hidden md:block absolute left-0 top-1/2 transform -translate-y-1/2 h-16 w-px bg-brand-gold/30" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
