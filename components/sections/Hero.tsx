'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const wordVariants = {
  hidden: { y: 60, opacity: 0 },
  visible: (custom: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, delay: custom * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const particles = [
    { left: '10%', duration: '12s', delay: '0s' },
    { left: '25%', duration: '15s', delay: '2s' },
    { left: '45%', duration: '10s', delay: '1s' },
    { left: '60%', duration: '13s', delay: '3s' },
    { left: '75%', duration: '11s', delay: '1.5s' },
    { left: '85%', duration: '14s', delay: '2.5s' },
    { left: '35%', duration: '9s', delay: '0.5s' },
    { left: '90%', duration: '12s', delay: '3.5s' },
  ];

  return (
    <section className="relative h-screen w-full overflow-hidden grain-texture">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/hero-bg.webp)',
        }}
      />
      
      <div className="absolute inset-0 bg-brand-dark/55" />

      {/* Floating Particles */}
      {particles.map((particle, index) => (
        <div
          key={index}
          className="floating-particle"
          style={{
            left: particle.left,
            bottom: '-10px',
            animation: `float-up ${particle.duration} linear infinite`,
            animationDelay: particle.delay,
          }}
        />
      ))}

      <div className="relative z-10 h-full flex items-center justify-start px-6 md:px-16 lg:pl-32 xl:pl-40">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl md:max-w-2xl text-right"
        >
          <div className="mb-8">
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
            >
              <motion.span
                custom={0}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="block mb-3"
              >
                نعمل <span className="gold-shimmer">بإتقان</span>
              </motion.span>
              <motion.span
                custom={1}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="block"
              >
                لـ<span className="gold-shimmer">رفاهية</span> تستحقها عائلتك
              </motion.span>
            </motion.h1>
          </div>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto"
          >
            حلول عقارية مبتكرة تجمع بين الجودة والاستدامة
          </motion.p>

          <motion.div variants={itemVariants}>
            <Link
              href="/projects"
              className="inline-block px-10 py-4 bg-brand-gold text-brand-dark font-bold rounded-full text-lg hover:scale-105 hover:shadow-2xl hover:glow-gold transition-all duration-300"
            >
              اكتشف مشاريعنا
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="text-brand-gold w-10 h-10" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
