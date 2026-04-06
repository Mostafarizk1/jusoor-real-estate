'use client';

import SectionTitle from '@/components/ui/SectionTitle';
import FeaturedProjectCard from '@/components/ui/FeaturedProjectCard';

const featuredProjects = [
  {
    title: 'مشروع جسور السلامة 1',
    metadata: {
      location: 'جدة - حي السلامة',
      area: '704 م²',
      category: 'شقق سكنية وملاحق',
      units: '18 وحدة سكنية',
    },
    imageSrc: '/images/projects/project1.jpg',
  },
  {
    title: 'مشروع رافال الروضة',
    metadata: {
      location: 'جدة - حي الروضة',
      area: '529 م²',
      category: 'شقق سكنية وملاحق',
      units: '13 وحدة سكنية',
    },
    imageSrc: '/images/projects/project2.jpg',
  },
  {
    title: 'مشروع جسور السلامة 2',
    metadata: {
      location: 'جدة - حي السلامة',
      area: '600 م²',
      category: 'شقق سكنية وملاحق',
      units: '14 وحدة سكنية',
    },
    imageSrc: '/images/projects/project3.jpg',
  },
];

export default function FeaturedProjects() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle subtitle="استكشف مشاريعنا المميزة">
          أبرز مشاريعنا
        </SectionTitle>

        <div className="flex flex-col gap-12">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard
              key={index}
              {...project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
