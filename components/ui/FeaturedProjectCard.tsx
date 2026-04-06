'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Maximize2, Building2, Home } from 'lucide-react';

interface ProjectMetadata {
  location: string;
  area: string;
  category: string;
  units: string;
}

interface FeaturedProjectCardProps {
  title: string;
  metadata: ProjectMetadata;
  imageSrc: string;
  index: number;
}

export default function FeaturedProjectCard({ title, metadata, imageSrc, index }: FeaturedProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_20px_60px_rgba(195,165,115,0.3)] transition-all duration-500"
    >
      <div className="flex flex-col md:flex-row">
        {/* Image Section - 50% */}
        <div className="relative w-full md:w-1/2 h-80 md:h-96 overflow-hidden">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent"></div>
        </div>

        {/* Content Section - 50% */}
        <div className="w-full md:w-1/2 flex flex-col justify-between p-8">
          {/* Title & Description */}
          <div>
            <h3 className="text-3xl font-bold text-brand-dark mb-4 group-hover:text-brand-gold transition-colors">
              {title}
            </h3>
            <p className="text-brand-dark/70 leading-relaxed mb-6">
              مشروع سكني متكامل يجمع بين الفخامة والراحة في موقع استراتيجي متميز
            </p>

            {/* CTA Button */}
            <Link
              href="/projects"
              className="inline-block px-8 py-3 bg-brand-gold text-brand-dark font-bold rounded-full hover:shadow-lg hover:shadow-brand-gold/30 hover:scale-105 transition-all duration-300"
            >
              اكتشف المشروع
            </Link>
          </div>

          {/* Metadata Bar */}
          <div className="mt-8 pt-6 border-t border-brand-gold/20">
            <div className="grid grid-cols-2 gap-4">
              {/* Location */}
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-brand-gold" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-xs text-brand-dark/60">الموقع</p>
                  <p className="text-sm font-bold text-brand-dark">{metadata.location}</p>
                </div>
              </div>

              {/* Area */}
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                  <Maximize2 className="w-5 h-5 text-brand-gold" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-xs text-brand-dark/60">المساحة</p>
                  <p className="text-sm font-bold text-brand-dark">{metadata.area}</p>
                </div>
              </div>

              {/* Category */}
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                  <Home className="w-5 h-5 text-brand-gold" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-xs text-brand-dark/60">الفئة</p>
                  <p className="text-sm font-bold text-brand-dark">{metadata.category}</p>
                </div>
              </div>

              {/* Units */}
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-brand-gold" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-xs text-brand-dark/60">الوحدات</p>
                  <p className="text-sm font-bold text-brand-dark">{metadata.units}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
