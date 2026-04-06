'use client';

import Navbar from '@/components/layout/Navbar';
import PageHero from '@/components/ui/PageHero';
import SectionTitle from '@/components/ui/SectionTitle';
import ServiceCard from '@/components/ui/ServiceCard';
import { Building2, Hammer, Pencil, TrendingUp, Building, Handshake } from 'lucide-react';

const services = [
  {
    number: '01',
    Icon: Building2,
    title: 'التطوير العقاري',
    description: 'نطوّر مشاريع عقارية نوعية انطلاقاً من دراسات استراتيجية دقيقة، تشمل اختيار المواقع، إعداد المخططات الرئيسية، وهيكلة الاستثمارات، وصولاً إلى تطوير أصول عقارية عالية الجودة تعزز مكانة المواقع وتحقق قيمة مستدامة للمستثمرين.',
  },
  {
    number: '02',
    Icon: Hammer,
    title: 'البناء والمقاولات',
    description: 'تنفيذ المشاريع وفق جداول زمنية دقيقة والتزام صارم بالمواصفات الفنية المعتمدة لضمان جودة إنشائية عالية ومستدامة.',
  },
  {
    number: '03',
    Icon: Pencil,
    title: 'التصميم المعماري',
    description: 'نعتمد أحدث التقنيات والحلول الهندسية لنقدّم تصاميم عصرية تجمع بين الجمال والعملية، وتعزز من قيمة مشاريعنا في القطاع.',
  },
  {
    number: '04',
    Icon: TrendingUp,
    title: 'التسويق العقاري',
    description: 'دراسة الفرص الاستثمارية وتحويل الأراضي الخام إلى مشاريع نوعية ذات قيمة سوقية متنامية تحقق عوائد مجزية للمستثمرين.',
  },
  {
    number: '05',
    Icon: Building,
    title: 'إدارة الأملاك',
    description: 'تطبيق منظومة تشغيلية شاملة تهدف إلى رفع كفاءة العقار وتقليل تكاليف الصيانة والتشغيل وضمان استدامة التدفقات المالية.',
  },
  {
    number: '06',
    Icon: Handshake,
    title: 'الوساطة العقارية',
    description: 'نتولى إدارة عمليات البيع والشراء وفق رؤية استراتيجية تشمل إعداد خطط تسويقية مدروسة، وصياغة عقود وساطة احترافية، وتحليل دقيق للعوائد.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar isDarkTheme={true} />
      <PageHero
        title="خدماتنا"
        breadcrumb={[
          { label: 'الرئيسية', href: '/' },
          { label: 'خدماتنا', href: '/services' },
        ]}
      />

      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle subtitle="نقدم منظومة متكاملة من الخدمات العقارية">
            خدماتنا المتكاملة
          </SectionTitle>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                {...service}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
