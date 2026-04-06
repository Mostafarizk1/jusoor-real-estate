'use client';

import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { FaXTwitter, FaInstagram, FaYoutube, FaSnapchat } from 'react-icons/fa6';

const socialLinks = [
  { name: 'Twitter', Icon: FaXTwitter, href: '#' },
  { name: 'Instagram', Icon: FaInstagram, href: '#' },
  { name: 'YouTube', Icon: FaYoutube, href: '#' },
  { name: 'Snapchat', Icon: FaSnapchat, href: '#' },
];

const quickLinks = [
  { name: 'من نحن', href: '/about' },
  { name: 'خدماتنا', href: '/services' },
  { name: 'مشاريعنا', href: '/projects' },
  { name: 'تواصل معنا', href: '#contact' },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-3xl font-bold text-brand-gold mb-4">جسور العقارية</h3>
            <p className="text-white/75 mb-6 leading-relaxed">
              نعمل بإتقان لرفاهية تستحقها عائلتك
            </p>
            
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-gold hover:scale-125 transition-all duration-200 text-white hover:text-brand-dark"
                  aria-label={social.name}
                >
                  <social.Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 text-brand-gold">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/75 hover:text-brand-gold transition-colors duration-300 inline-block hover:translate-x-2 transform"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 text-brand-gold">تواصل معنا</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-brand-gold flex-shrink-0 mt-1" />
                <p className="text-white/75">جدة، المملكة العربية السعودية</p>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-6 h-6 text-brand-gold flex-shrink-0" />
                <a
                  href="tel:920017858"
                  className="text-white/75 hover:text-brand-gold transition-colors text-xl font-semibold direction-ltr"
                >
                  920017858
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <p className="text-center text-white/60">
            © 2025 جسور العقارية. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
