'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  location: string;
  status: string;
  image: string;
  delay?: number;
}

export default function ProjectCard({ title, location, status, image, delay = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
    >
      <div className="relative h-64 overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full"
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
        </motion.div>
        
        <div className="absolute top-4 right-4">
          <span className="px-4 py-2 bg-brand-gold text-brand-dark font-semibold rounded-full text-sm">
            {status}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-bold text-brand-dark mb-2 group-hover:text-brand-gold transition-colors">
          {title}
        </h3>
        <p className="text-brand-dark/70 mb-4">{location}</p>
        
        <button className="w-full py-3 border-2 border-brand-gold text-brand-gold font-semibold rounded-full hover:bg-brand-gold hover:text-white transition-all duration-300">
          عرض التفاصيل
        </button>
      </div>
    </motion.div>
  );
}
