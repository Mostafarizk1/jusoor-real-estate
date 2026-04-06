'use client';

import { motion } from 'framer-motion';
import SectionTitle from '@/components/ui/SectionTitle';
import { Award, Key, Ruler, Leaf } from 'lucide-react';

const features = [
  {
    Icon: Award,
    number: '01',
    title: 'جودة لا تُضاهى',
    description: 'نلتزم بأعلى معايير الجودة في التصميم والتنفيذ لضمان تميز مشاريعنا',
  },
  {
    Icon: Key,
    number: '02',
    title: 'ثقة وشفافية',
    description: 'نبني علاقات طويلة الأمد مع عملائنا من خلال الشفافية والمصداقية',
  },
  {
    Icon: Ruler,
    number: '03',
    title: 'تصميم عصري',
    description: 'تصاميم معمارية حديثة تجمع بين الجمال والوظيفية والاستدامة',
  },
  {
    Icon: Leaf,
    number: '04',
    title: 'استدامة حقيقية',
    description: 'نستخدم تقنيات ومواد صديقة للبيئة لبناء مستقبل أفضل',
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle>لماذا تختار جسور؟</SectionTitle>
        
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="relative bg-white p-8 rounded-lg shadow-md hover:shadow-[0_20px_60px_rgba(195,165,115,0.2)] transition-all duration-300 group overflow-hidden"
            >
              {/* Number Badge */}
              <div className="absolute top-6 right-6 text-2xl font-bold text-brand-gold">
                {feature.number}
              </div>

              {/* Icon */}
              <feature.Icon className="w-12 h-12 text-brand-gold mb-4" strokeWidth={1.5} />
              
              <h3 className="text-2xl font-bold text-brand-dark mb-3">{feature.title}</h3>
              <p className="text-brand-dark/70 leading-relaxed">{feature.description}</p>

              {/* Bottom line reveal effect */}
              <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-brand-gold group-hover:w-full transition-all duration-400 ease-out"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
