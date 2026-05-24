'use client';

import { useState } from 'react';
import { Check, Sparkles, Zap } from 'lucide-react';
import SectionWrapper from '@/components/section-wrapper';
import { StaggerContainer, StaggerItem } from '@/components/section-wrapper';
import ContactModal from '@/components/contact-modal';

const plans = [
  {
    name: 'Starter',
    price: '₹25,000',
    description: 'Perfect for small businesses and personal brands launching online.',
    features: [
      'Custom Landing Page Design',
      'Up to 5 Pages',
      'Mobile Responsive',
      'Basic SEO Setup',
      'Contact Form Integration',
      '1 Month Support',
      'Free SSL Certificate',
    ],
    cta: 'Get Started',
    popular: false,
    service: 'Web Design' as const,
    budget: 'Under ₹25K' as const,
  },
  {
    name: 'Growth',
    price: '₹75,000',
    description: 'For growing businesses that need a powerful, custom web presence.',
    features: [
      'Custom Web App / Website',
      'Up to 15 Pages',
      'Advanced Animations',
      'Advanced SEO & Analytics',
      'CMS Integration',
      'Payment Gateway Setup',
      'Performance Optimization',
      '3 Months Support',
      'Priority Bug Fixes',
    ],
    cta: 'Choose Growth',
    popular: true,
    service: 'Web App' as const,
    budget: '₹25K–₹75K' as const,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For organizations that need a full-scale, enterprise-grade solution.',
    features: [
      'Full-Scale Custom Solution',
      'Unlimited Pages',
      'Custom API Development',
      'Database Architecture',
      'Cloud Infrastructure Setup',
      'CI/CD Pipeline',
      'Dedicated Project Manager',
      'Unlimited Support',
      'SLA Guarantee',
      'Source Code Ownership',
    ],
    cta: 'Contact Us',
    popular: false,
    service: 'Web App' as const,
    budget: '₹2L+' as const,
  },
];

export default function Pricing() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>();
  const [selectedBudget, setSelectedBudget] = useState<string>();

  const handlePlanSelect = (service: string, budget: string) => {
    setSelectedService(service);
    setSelectedBudget(budget);
    setIsContactOpen(true);
  };

  return (
    <SectionWrapper id="pricing">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-indigo-400 uppercase tracking-wider">
            Pricing
          </span>
          <h2 className="section-heading mt-3">
            Transparent <span className="gradient-text">Pricing</span>
          </h2>
          <p className="section-subheading">
            Flexible plans designed to match your project scope and budget.
            No hidden fees — ever.
          </p>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan) => (
            <StaggerItem key={plan.name}>
              <div
                className={`relative glass-card p-8 flex flex-col h-full transition-all duration-500 ${
                  plan.popular
                    ? 'border-indigo-500/40 shadow-xl shadow-indigo-500/10 scale-[1.02] md:scale-105'
                    : 'hover:border-white/10'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full text-xs font-bold text-white shadow-lg shadow-indigo-500/25">
                      <Sparkles className="w-3.5 h-3.5" />
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="font-syne text-xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="font-syne text-4xl font-extrabold text-white">
                      {plan.price}
                    </span>
                    {plan.price !== 'Custom' && (
                      <span className="text-sm text-gray-500">/project</span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePlanSelect(plan.service, plan.budget)}
                  className={`w-full py-4 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    plan.popular
                      ? 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-500/25'
                      : 'bg-white/[0.03] text-white border border-white/10 hover:border-indigo-500/30 hover:bg-white/[0.05]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    {plan.cta}
                  </span>
                </button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        preSelectedService={selectedService}
        preSelectedBudget={selectedBudget}
      />
    </SectionWrapper>
  );
}
