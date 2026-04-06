'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import PageHero from '@/components/ui/PageHero';
import SectionTitle from '@/components/ui/SectionTitle';
import ProjectCard from '@/components/ui/ProjectCard';

const allProjects = [
  {
    title: 'مجمع النخبة السكني',
    location: 'جدة، المملكة العربية السعودية',
    status: 'مكتمل',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
  },
  {
    title: 'أبراج الواحة',
    location: 'جدة، المملكة العربية السعودية',
    status: 'قيد التنفيذ',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
  },
  {
    title: 'مشروع الريان الحديث',
    location: 'جدة، المملكة العربية السعودية',
    status: 'قيد التنفيذ',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
  },
  {
    title: 'فلل الياسمين',
    location: 'جدة، المملكة العربية السعودية',
    status: 'مكتمل',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
  },
  {
    title: 'مجمع البحيرة التجاري',
    location: 'جدة، المملكة العربية السعودية',
    status: 'قيد التنفيذ',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
  },
  {
    title: 'واحة السكون السكنية',
    location: 'جدة، المملكة العربية السعودية',
    status: 'مكتمل',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
  },
];

const filters = ['الكل', 'قيد التنفيذ', 'مكتمل'];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('الكل');

  const filteredProjects = activeFilter === 'الكل'
    ? allProjects
    : allProjects.filter(project => project.status === activeFilter);

  return (
    <>
      <Navbar isDarkTheme={true} />
      <PageHero
        title="مشاريعنا"
        breadcrumb={[
          { label: 'الرئيسية', href: '/' },
          { label: 'مشاريعنا', href: '/projects' },
        ]}
      />

      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle>مشاريعنا العقارية</SectionTitle>

          <div className="flex justify-center gap-4 mb-16 relative">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`relative px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-brand-gold text-brand-dark shadow-lg'
                    : 'bg-transparent border border-brand-gold text-brand-gold hover:bg-brand-gold/10'
                }`}
              >
                {filter}
                {activeFilter === filter && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute inset-0 bg-brand-gold rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={`${activeFilter}-${index}`}
                  {...project}
                  delay={index * 0.1}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
