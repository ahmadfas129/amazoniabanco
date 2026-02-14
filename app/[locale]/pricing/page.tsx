'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import { plans } from '@/lib/plans';

export default function PricingPage() {
  const t = useTranslations('pricing');
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const currentLocale = pathname.split('/')[1] || 'pt';
  const [loading, setLoading] = useState<string | null>(null);

  const handleSelectPlan = async (planKey: string) => {
    if (!session) {
      router.push(`/${currentLocale}/login`);
      return;
    }

    setLoading(planKey);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan: planKey,
          userId: session.user.id,
        }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Failed to create checkout session');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to proceed to checkout');
    } finally {
      setLoading(null);
    }
  };

  const pricingPlans = [
    {
      key: 'basic',
      name: t('basic.name'),
      price: plans.basic.price,
      features: plans.basic.features,
      popular: false,
    },
    {
      key: 'premium',
      name: t('premium.name'),
      price: plans.premium.price,
      features: plans.premium.features,
      popular: true,
    },
    {
      key: 'business',
      name: t('business.name'),
      price: plans.business.price,
      features: plans.business.features,
      popular: false,
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('title')}</h1>
            <p className="text-xl text-white/90">{t('subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                  plan.popular ? 'ring-2 ring-primary' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                      <Zap className="w-4 h-4" />
                      <span>Popular</span>
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-primary">${plan.price}</span>
                    <span className="text-gray-500 ml-2">{t('monthly')}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSelectPlan(plan.key)}
                  disabled={loading === plan.key}
                  className={`w-full py-3 font-semibold rounded-lg transition-all ${
                    plan.popular
                      ? 'bg-gradient-primary text-white hover:opacity-90'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  } disabled:opacity-50`}
                >
                  {loading === plan.key ? 'Processing...' : t('selectPlan')}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ or Additional Info */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">All plans include:</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            <div>
              <div className="text-2xl font-bold text-primary mb-2">0%</div>
              <div className="text-gray-600">Hidden Fees</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary mb-2">24/7</div>
              <div className="text-gray-600">Support</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary mb-2">100%</div>
              <div className="text-gray-600">Secure</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary mb-2">30 Days</div>
              <div className="text-gray-600">Money Back</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
