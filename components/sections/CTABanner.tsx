'use client';

import { motion } from 'framer-motion';

export default function CTABanner() {
  return (
    <section className="relative py-20 bg-brand-dark overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        viewport={{ once: true }}
        className="absolute inset-0 bg-gradient-to-l from-brand-gold/20 to-transparent"
      />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl font-bold text-white mb-6"
        >
          هل أنت مستعد للاستثمار الذكي؟
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl text-white/80 mb-10"
        >
          تواصل معنا اليوم وابدأ رحلتك العقارية
        </motion.p>
        
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.05 }}
          className="inline-block px-10 py-4 bg-brand-gold text-brand-dark font-bold rounded-full text-lg hover:shadow-2xl hover:glow-gold transition-all duration-300"
        >
          تواصل معنا الآن
        </motion.a>
      </div>
    </section>
  );
}
