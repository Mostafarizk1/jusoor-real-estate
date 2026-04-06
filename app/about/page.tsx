'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import PageHero from '@/components/ui/PageHero';
import { Eye, Target } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Navbar isDarkTheme={true} />
      <PageHero
        title="من نحن"
        breadcrumb={[
          { label: 'الرئيسية', href: '/' },
          { label: 'من نحن', href: '/about' },
        ]}
      />

      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8">
                <span className="text-brand-gold font-bold text-lg mb-2 block">تأسيس الشركة</span>
                <div className="w-16 h-1 bg-brand-gold mb-6"></div>
              </div>

              <div className="space-y-6 text-brand-dark/80 leading-relaxed text-lg">
                <p>
                  تأسست شركة جسور العقارية بهدف تقديم حلول عقارية مبتكرة ومستدامة، تلبي احتياجات السوق المحلي وتواكب تطلعاته المستقبلية.
                </p>
                <p>
                  نلتزم في جسور بتطوير مشاريع عقارية بمفهوم متكامل يجمع بين التصميم العصري والجودة العالية، مع التركيز على الاستدامة وتوظيف التقنيات الحديثة، لخلق بيئات سكنية مدروسة تحقق قيمة حقيقية.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-96"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 border-8 border-brand-gold/30 rounded-full" />
                <div className="absolute w-48 h-48 border-8 border-brand-gold/50 rounded-full" />
                <div className="absolute w-32 h-32 bg-brand-gold/20 rounded-full" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-dark">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-brand-gold mb-8">
              لماذا جسور؟
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute top-0 right-0 text-9xl text-brand-gold/10 font-bold leading-none">
              "
            </div>
            
            <div className="relative z-10 space-y-6 text-white/90 text-lg leading-relaxed pt-12">
              <p>
                اخترنا اسم (جسور) لأنه يعكس جوهر عملنا: فنحن نؤمن بربط جودة السكن باحتياجات العائلة ونؤمن بالربط بين المشاريع العقارية والتخطيط الواعي بقيمة الاستثمار.
              </p>
              <p>
                في (جسور) نطور مشاريع تمد جسراً بين الفكرة الأولى، والتنفيذ المتقن بأدق التفاصيل، والمنتج النهائي الذي يتمتع بأعلى المواصفات.
              </p>
              <p className="text-brand-gold font-semibold">
                مع (جسور) تحظى بتجربة سكنية موثوقة تحافظ على قيمتها على مر الزمن.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-brand-bg p-10 rounded-lg border-r-6 border-brand-gold shadow-lg"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center">
                  <Eye className="w-8 h-8 text-brand-dark" />
                </div>
                <h3 className="text-3xl font-bold text-brand-dark">رؤيتنا</h3>
              </div>
              
              <p className="text-brand-dark/80 leading-relaxed text-lg">
                أن تكون (جسور) العقارية جهةً رائدةً في مجال التطوير العقاري، من خلال تطوير مشاريع نوعية تسهم في تحسين جودة الحياة، وفق فلسفةٍ معمارية تتوافق مع مستهدفات رؤية المملكة 2030، وتقدّم نماذج مبتكرة في السوق العقاري.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="bg-brand-bg p-10 rounded-lg border-r-6 border-brand-gold shadow-lg"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center">
                  <Target className="w-8 h-8 text-brand-dark" />
                </div>
                <h3 className="text-3xl font-bold text-brand-dark">رسالتنا</h3>
              </div>
              
              <p className="text-brand-dark/80 leading-relaxed text-lg">
                نلتزم بتطوير مشاريع عقارية بمفهوم متكامل ومستقبلي، تعتمد على التخطيط المدروس والتنفيذ المتقن، وتهدف إلى توفير بيئة سكنية مناسبة تلبي احتياجات العائلة والمستثمر.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
