'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import PageHero from '@/components/ui/PageHero';
import { MapPin, Phone, Clock } from 'lucide-react';
import { FaXTwitter, FaInstagram, FaYoutube, FaSnapchat } from 'react-icons/fa6';

const contactInfo = [
  {
    icon: MapPin,
    label: 'الموقع',
    value: 'جدة، المملكة العربية السعودية',
  },
  {
    icon: Phone,
    label: 'الهاتف',
    value: '920017858',
  },
  {
    icon: Clock,
    label: 'ساعات العمل',
    value: 'الأحد – الخميس، 9ص – 6م',
  },
];

const socialLinks = [
  { name: 'Twitter', Icon: FaXTwitter, href: '#' },
  { name: 'Instagram', Icon: FaInstagram, href: '#' },
  { name: 'YouTube', Icon: FaYoutube, href: '#' },
  { name: 'Snapchat', Icon: FaSnapchat, href: '#' },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    requestType: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Navbar isDarkTheme={true} />
      <PageHero
        title="تواصل معنا"
        breadcrumb={[
          { label: 'الرئيسية', href: '/' },
          { label: 'تواصل معنا', href: '/contact' },
        ]}
      />

      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-white p-6 rounded-lg shadow-md border-r-4 border-brand-gold"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-brand-dark/60 mb-1">{info.label}</p>
                      <p className="text-lg font-bold text-brand-dark">{info.value}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Social Media */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white p-6 rounded-lg shadow-md border-r-4 border-brand-gold"
              >
                <p className="text-sm text-brand-dark/60 mb-4 font-semibold">تابعنا على</p>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      className="w-12 h-12 bg-brand-bg border border-brand-gold/20 rounded-full flex items-center justify-center text-brand-dark hover:text-brand-gold hover:border-brand-gold transition-all duration-300 group"
                      aria-label={social.name}
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <social.Icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-brand-dark mb-6">أرسل لنا رسالة</h3>

                <div className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-brand-dark font-semibold mb-2">
                      الاسم الكامل
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-brand-dark/20 rounded-lg focus:outline-none focus:border-brand-gold transition-colors text-right"
                      placeholder="أدخل اسمك الكامل"
                      dir="rtl"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-brand-dark font-semibold mb-2">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-brand-dark/20 rounded-lg focus:outline-none focus:border-brand-gold transition-colors text-right"
                      placeholder="example@email.com"
                      dir="rtl"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-brand-dark font-semibold mb-2">
                      رقم الجوال
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-brand-dark/20 rounded-lg focus:outline-none focus:border-brand-gold transition-colors text-right"
                      placeholder="05xxxxxxxx"
                      dir="rtl"
                    />
                  </div>

                  <div>
                    <label htmlFor="requestType" className="block text-brand-dark font-semibold mb-2">
                      نوع الطلب
                    </label>
                    <select
                      id="requestType"
                      name="requestType"
                      value={formData.requestType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-brand-dark/20 rounded-lg focus:outline-none focus:border-brand-gold transition-colors text-right"
                      dir="rtl"
                    >
                      <option value="">اختر نوع الطلب</option>
                      <option value="general">استفسار عام</option>
                      <option value="project">طلب مشروع</option>
                      <option value="partnership">شراكة</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-brand-dark font-semibold mb-2">
                      الرسالة
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-brand-dark/20 rounded-lg focus:outline-none focus:border-brand-gold transition-colors resize-none text-right"
                      placeholder="اكتب رسالتك هنا..."
                      dir="rtl"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-gold text-brand-dark font-bold rounded-full hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/20 transition-all duration-300"
                  >
                    إرسال الرسالة
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
