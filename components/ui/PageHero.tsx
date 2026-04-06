'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface PageHeroProps {
  title: string;
  breadcrumb?: { label: string; href: string }[];
}

export default function PageHero({ title, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative h-[50vh] w-full overflow-hidden bg-brand-dark">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 border-4 border-brand-gold transform rotate-45 translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 border-4 border-brand-gold transform rotate-12 -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-6xl font-bold text-white mb-6"
        >
          {title}
        </motion.h1>

        {breadcrumb && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 text-white/80"
          >
            {breadcrumb.map((item, index) => (
              <span key={index} className="flex items-center gap-3">
                <Link
                  href={item.href}
                  className="hover:text-brand-gold transition-colors"
                >
                  {item.label}
                </Link>
                {index < breadcrumb.length - 1 && (
                  <span className="text-brand-gold">/</span>
                )}
              </span>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
