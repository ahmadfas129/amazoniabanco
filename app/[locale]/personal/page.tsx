'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { CreditCard, TrendingUp, PiggyBank, Receipt } from 'lucide-react';

export default function PersonalPage() {
  const t = useTranslations('personal');
  const pathname = usePathname();
  const currentLocale = pathname.split('/')[1] || 'pt';

  const services = [
    {
      icon: <CreditCard className="w-10 h-10" />,
      title: t('accounts'),
      description: 'Free checking and savings accounts with no monthly fees',
    },
    {
      icon: <CreditCard className="w-10 h-10" />,
      title: t('cards'),
      description: 'Credit and debit cards with cashback rewards',
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: t('investments'),
      description: 'Smart investment options with competitive returns',
    },
    {
      icon: <PiggyBank className="w-10 h-10" />,
      title: t('loans'),
      description: 'Personal loans with flexible payment terms',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('title')}</h1>
            <p className="text-xl text-white/90 mb-8">{t('subtitle')}</p>
            <Link
              href={`/${currentLocale}/signup`}
              className="inline-block px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Open Account
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center text-white mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-xl text-gray-600">Banking made simple and secure</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">0%</div>
              <div className="text-xl text-gray-600">Monthly Fees</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-xl text-gray-600">Customer Support</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-xl text-gray-600">Secure</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
