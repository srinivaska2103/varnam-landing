'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  X,
  User,
  Layers,
  Crown,
  Gem,
  ArrowRight,
  PhoneCall,
  ChevronDown,
  ChevronUp,
  BarChart3,
} from 'lucide-react';

const INITIAL_FEATURES_COUNT = 5;

const COMPARISON_ROWS = [
  { label: 'Customer Management', starter: true, basic: true, growth: true, enterprise: true },
  { label: 'Enquiry Management', starter: true, basic: true, growth: true, enterprise: true },
  { label: 'Services and Packages', starter: true, basic: true, growth: true, enterprise: true },
  { label: 'Consultations', starter: true, basic: true, growth: true, enterprise: true },
  { label: 'Booking Management', starter: true, basic: true, growth: true, enterprise: true },
  { label: 'Calendar', starter: true, basic: true, growth: true, enterprise: true },
  { label: 'Quotations', starter: true, basic: true, growth: true, enterprise: true },
  { label: 'Payments', starter: true, basic: true, growth: true, enterprise: true },
  { label: 'Expenses', starter: true, basic: true, growth: true, enterprise: true },
  { label: 'Reports', starter: true, basic: true, growth: true, enterprise: true },
  { label: 'Shareable Enquiry Form', starter: true, basic: true, growth: true, enterprise: true },
  { label: 'WhatsApp Campaigns', starter: false, basic: true, growth: true, enterprise: true },
  { label: 'WhatsApp Automations', starter: false, basic: true, growth: true, enterprise: true },
  { label: 'Branded Website', starter: false, basic: false, growth: true, enterprise: true },
  { label: 'Custom Domain', starter: false, basic: false, growth: false, enterprise: true },
  { label: 'Additional Users', starter: false, basic: true, growth: true, enterprise: true },
  { label: 'Role-Based Access', starter: false, basic: true, growth: true, enterprise: true },
  { label: 'Dedicated Hosting', starter: false, basic: false, growth: false, enterprise: true },
  { label: 'Priority Support', starter: false, basic: false, growth: true, enterprise: true },
];

export default function PricingSection() {
  const [expandedPlans, setExpandedPlans] = useState({});
  const [showComparison, setShowComparison] = useState(false);

  const togglePlanFeatures = (planId) => {
    setExpandedPlans((prev) => ({ ...prev, [planId]: !prev[planId] }));
  };

  const handleToggleComparison = () => {
    const next = !showComparison;
    setShowComparison(next);
    if (next) {
      setTimeout(() => {
        const el = document.getElementById('plans-comparison-table');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  const plans = [
    {
      id: 'STARTER',
<<<<<<< HEAD
      name: 'STARTER',
      tagline: 'Entry-level plan with essential tools to organise your bridal studio.',
=======
      name: 'Starter',
      category: 'Solo Artists',
      tagline: 'Essential tools to organise your bridal studio.',
>>>>>>> c3770e1 (land)
      price: '₹299',
      period: '/ month',
      icon: User,
      isPopular: false,
      ctaText: 'Get Started',
      ctaHref: 'https://app.varnam.vexatech.in/register?plan=STARTER_MONTHLY',
<<<<<<< HEAD
      featuresHeader: 'Essential studio tools:',
=======
>>>>>>> c3770e1 (land)
      features: [
        'Customer Management',
        'Enquiry Management',
        'Customer Details Tracking',
        'Bridal Services & Packages Management',
        'Consultation Management',
        'Booking Management',
        'Multi-Event Calendar',
        'Quotation Management',
        'Payment & Advance Tracking',
        'Pending Balance Tracking',
        'Expense Management',
        'Basic Business Reports',
        'Shareable Enquiry Form',
      ],
<<<<<<< HEAD
      excludedFeatures: [],
=======
      excludedFeatures: [
        'WhatsApp Campaigns',
        'WhatsApp Automated Messages',
        'Branded Studio Website',
        'Additional User Accounts',
        'Role-Based Staff Access',
      ],
>>>>>>> c3770e1 (land)
    },
    {
      id: 'BASIC',
      name: 'Basic',
      category: 'Growing Studios',
      tagline: 'Complete studio management tools for independent bridal artists.',
      price: '₹599',
      period: '/ month',
      icon: Layers,
      isPopular: false,
      ctaText: 'Get Started',
      ctaHref: 'https://app.varnam.vexatech.in/register?plan=BASIC_MONTHLY',
      features: [
        'Customer Management (CRM)',
        'Enquiry Management & Lead Capture',
        'Public Shareable Enquiry Form',
        'Bookings & Multi-Event Calendar',
        'Consultations & Bridal Trials',
        'Services & Packages Catalog',
        'Quotations & Pricing Estimates',
        'Manual Payment Records & Receipts',
        'Expenses & Margin Tracking',
        'Reports & Analytics Overview',
        'Studio & Email Notifications',
      ],
      excludedFeatures: [
        'Branded Public Studio Website',
        'Custom Domain & Dedicated Hosting',
        'Own WhatsApp Business Number Integration',
      ],
    },
    {
      id: 'GROWTH',
      name: 'Growth',
      category: 'Scaling Studios',
      tagline: 'Ideal for scaling studios that want online bridal client acquisition.',
      price: '₹999',
      period: '/ month',
      icon: Crown,
      isPopular: true,
      ctaText: 'Get Started',
      ctaHref: 'https://app.varnam.vexatech.in/register?plan=GROWTH_MONTHLY',
      features: [
        'All Basic Plan Features',
        'Branded Public Studio Website',
        'Public Website Enquiry Integration',
        'Public Services Catalogue',
        'Public Packages Catalogue',
        'Online Customer Enquiry Submissions',
        'Website-Based Lead Generation',
        'Priority Technical Support',
      ],
      excludedFeatures: [
        'Custom Domain Configuration',
        'Dedicated Server Hosting',
        'Own WhatsApp Business Number Integration',
      ],
    },
    {
      id: 'PREMIUM',
      name: 'Enterprise',
      category: 'Enterprise',
      tagline: 'Full luxury suite with a custom-hosted branded website on your own domain.',
      price: '₹29,999',
      period: 'One-time setup & license',
      icon: Gem,
      isPopular: false,
      ctaText: 'Contact Sales',
      ctaHref: '#contact',
      features: [
        'All Growth Plan Features',
        'Custom Domain Configuration',
        'Dedicated Server Hosting',
        '1 Year Free Domain and Hosting',
        'VIP Setup & Migration Assistance',
        'Dedicated Priority Support',
        'Own WhatsApp Business Number Integration',
        'WhatsApp Campaign Management',
      ],
      excludedFeatures: [],
    },
  ];

  const handleScrollToContact = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 85;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = target.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#FFF8F0] border-b border-[#F0E5DA] relative overflow-hidden">
      {/* Subtle Floral Line-Art Decorations */}
      <svg
        className="pointer-events-none absolute top-6 right-0 w-48 h-48 text-[#FF6B00]/15 hidden md:block"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <path d="M180 20C140 40 120 80 110 130M180 20C160 60 130 90 80 100M150 50C165 35 185 35 190 50C175 65 155 65 150 50ZM125 85C140 70 160 70 165 85C150 100 130 100 125 85Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <svg
        className="pointer-events-none absolute bottom-6 left-0 w-48 h-48 text-[#FF6B00]/15 hidden md:block"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <path d="M20 180C60 160 80 120 90 70M20 180C40 140 70 110 120 100M50 150C35 165 15 165 10 150C25 135 45 135 50 150ZM75 115C60 130 40 130 35 115C50 100 70 100 75 115Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center space-y-3"
        >
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#1F2937] tracking-tight">
            Pricing
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed">
            Choose the right plan to manage your bridal studio enquiries, bookings, clients and growth — all in one place.
          </p>
        </motion.div>

<<<<<<< HEAD
        {/* Interactive Studio Stage Quick-Select */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {plans.map((p) => {
            const isSelected = activePlan === p.id;
            return (
              <button
                key={`tab-${p.id}`}
                type="button"
                suppressHydrationWarning
                onClick={() => setActivePlan(p.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25 scale-105'
                    : 'bg-white text-[#6B7280] border border-[#F0E5DA] hover:border-[#FF6B00]/50 hover:text-[#1F2937]'
                }`}
              >
                <span>{p.name}</span>
                <span className={`text-[10px] ${isSelected ? 'text-white/90' : 'text-[#9CA3AF]'}`}>
                  {p.price}
                </span>
              </button>
            );
          })}
        </div>

        {/* Pricing Cards Grid with Framer Motion Stagger */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 xl:gap-6 items-stretch">
=======
        {/* Four Pricing Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
>>>>>>> c3770e1 (land)
          {plans.map((plan, idx) => {
            const isGrowth = plan.isPopular;
            const isEnterprise = plan.id === 'PREMIUM';
            const Icon = plan.icon;
            const isExpanded = Boolean(expandedPlans[plan.id]);
            const totalFeatures = plan.features.length + plan.excludedFeatures.length;
            const visibleFeatures = isExpanded ? plan.features : plan.features.slice(0, INITIAL_FEATURES_COUNT);

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
<<<<<<< HEAD
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{ y: -6 }}
                className={`relative rounded-3xl bg-white transition-all duration-300 flex flex-col justify-between ${
                  isGrowth
                    ? 'border-2 border-[#FF6B00] shadow-[0_20px_50px_rgba(255,107,0,0.18)]'
                    : 'border border-[#F0E5DA] shadow-sm hover:shadow-xl hover:border-[#FF6B00]/40'
                } p-6 sm:p-7`}
              >
                {/* Popular Pill */}
                {isGrowth && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FF6B00] text-white text-[11px] font-bold uppercase tracking-wider shadow-md whitespace-nowrap">
                    <Sparkles className="w-3 h-3 shrink-0" />
                    <span>Most Popular</span>
                  </div>
                )}

=======
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                  isGrowth
                    ? 'bg-gradient-to-br from-[#FF6B00] to-[#E55400] text-white shadow-[0_20px_50px_rgba(255,107,0,0.28)] border border-[#FF6B00]'
                    : 'bg-white text-[#1F2937] border border-[#F0E5DA] shadow-sm hover:shadow-xl hover:border-[#FF6B00]/40'
                }`}
              >
                {/* Top Content */}
>>>>>>> c3770e1 (land)
                <div>
                  {/* Icon + Plan Name + Most Popular Badge */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isGrowth ? 'bg-white/20 text-white' : 'bg-[#FFF0E5] text-[#FF6B00]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider block ${
                            isGrowth ? 'text-white/85' : 'text-[#6B7280]'
                          }`}
                        >
                          {plan.category}
                        </span>
                        <h3 className={`text-xl font-serif font-bold leading-tight ${isGrowth ? 'text-white' : 'text-[#1F2937]'}`}>
                          {plan.name}
                        </h3>
                      </div>
                    </div>

                    {isGrowth && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#FF6B00] text-[10px] font-extrabold uppercase tracking-wider shadow-xs whitespace-nowrap">
                        <Crown className="w-3 h-3" />
                        Most Popular
                      </span>
                    )}
                  </div>

<<<<<<< HEAD
                  {/* Price Block */}
                  <div className="mt-5 pb-5 border-b border-stone-100">
                    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                      <span className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#6B7280] whitespace-nowrap">
=======
                  {/* Price */}
                  <div className="mt-5">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isGrowth ? 'text-white' : 'text-[#1F2937]'}`}>
                        {plan.price}
                      </span>
                      <span className={`text-xs font-medium ${isGrowth ? 'text-white/85' : 'text-[#6B7280]'}`}>
>>>>>>> c3770e1 (land)
                        {plan.period}
                      </span>
                    </div>
                    <p className={`mt-2 text-xs leading-relaxed min-h-[36px] ${isGrowth ? 'text-white/90' : 'text-[#6B7280]'}`}>
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Thin Separator */}
                  <div className={`my-5 border-t ${isGrowth ? 'border-white/20' : 'border-[#F0E5DA]'}`} />

                  {/* Features List */}
                  <ul className="space-y-2.5">
                    {visibleFeatures.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className={`flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug ${
                          isGrowth ? 'text-white' : 'text-[#1F2937]'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-[5px] flex items-center justify-center shrink-0 mt-0.5 ${
                            isGrowth ? 'bg-white text-[#FF6B00]' : 'bg-[#FF6B00] text-white'
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}

                    {isExpanded &&
                      plan.excludedFeatures.map((exFeature, eIdx) => (
                        <li
                          key={`ex-${eIdx}`}
                          className={`flex items-start gap-2.5 text-xs leading-snug line-through ${
                            isGrowth ? 'text-white/60' : 'text-stone-400'
                          }`}
                        >
                          <span className="w-4 h-4 flex items-center justify-center shrink-0 mt-0.5">
                            <X className="w-3 h-3" />
                          </span>
                          <span>{exFeature}</span>
                        </li>
                      ))}
                  </ul>

                  {/* View All Features / Show Less */}
                  {totalFeatures > INITIAL_FEATURES_COUNT && (
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => togglePlanFeatures(plan.id)}
                      className={`mt-4 inline-flex items-center gap-1 text-xs font-bold transition-colors cursor-pointer ${
                        isGrowth ? 'text-white hover:text-white/80' : 'text-[#FF6B00] hover:text-[#E05E00]'
                      }`}
                    >
                      <span>{isExpanded ? 'Show Less' : 'View All Features'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  )}
                </div>

                {/* Bottom Aligned CTA */}
                <div className="mt-7 pt-2">
                  <a
                    href={plan.ctaHref}
                    onClick={
                      plan.ctaHref.startsWith('#')
                        ? (e) => handleScrollToContact(e, plan.ctaHref)
                        : undefined
                    }
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full font-bold text-sm transition-all duration-200 cursor-pointer ${
                      isGrowth
                        ? 'bg-white text-[#FF6B00] hover:bg-[#FFF8F0] shadow-md'
                        : isEnterprise
                        ? 'bg-white text-[#FF6B00] border-2 border-[#FF6B00] hover:bg-[#FF6B00] hover:text-white'
                        : 'bg-white text-[#FF6B00] border border-[#FF6B00]/50 hover:bg-[#FF6B00] hover:text-white'
                    }`}
                  >
                    {plan.ctaText === 'Contact Sales' && <PhoneCall className="w-4 h-4" />}
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View Plans Comparison Button */}
        <div className="mt-12 text-center">
          <button
            type="button"
            suppressHydrationWarning
            onClick={handleToggleComparison}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFF0E5] hover:bg-[#FF6B00] text-[#FF6B00] hover:text-white border border-[#FF6B00]/25 font-bold text-sm transition-all duration-200 shadow-xs cursor-pointer"
          >
            <BarChart3 className="w-4 h-4" />
            <span>{showComparison ? 'Hide Plans Comparison' : 'View Plans Comparison'}</span>
          </button>
        </div>

        {/* Expandable Plan Comparison Table */}
        <AnimatePresence>
          {showComparison && (
            <motion.div
              id="plans-comparison-table"
              initial={{ opacity: 0, height: 0, y: 16 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: 16 }}
              transition={{ duration: 0.3 }}
              className="mt-10 overflow-hidden"
            >
              <div className="bg-white rounded-3xl border border-[#F0E5DA] shadow-sm overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b border-[#F0E5DA] bg-[#FFF8F0]/60">
                      <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                        Features
                      </th>
                      <th className="py-4 px-4 text-center text-sm font-serif font-bold text-[#1F2937]">
                        Starter<span className="block text-[11px] font-sans font-normal text-[#6B7280]">₹299/mo</span>
                      </th>
                      <th className="py-4 px-4 text-center text-sm font-serif font-bold text-[#1F2937]">
                        Basic<span className="block text-[11px] font-sans font-normal text-[#6B7280]">₹599/mo</span>
                      </th>
                      <th className="py-4 px-4 text-center text-sm font-serif font-bold text-[#FF6B00]">
                        Growth<span className="block text-[11px] font-sans font-normal text-[#FF6B00]/80">₹999/mo</span>
                      </th>
                      <th className="py-4 px-4 text-center text-sm font-serif font-bold text-[#1F2937]">
                        Enterprise<span className="block text-[11px] font-sans font-normal text-[#6B7280]">₹29,999</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0E5DA]/70 text-xs sm:text-sm">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.label} className="hover:bg-[#FFF8F0]/40 transition-colors">
                        <td className="py-3.5 px-5 font-medium text-[#1F2937]">{row.label}</td>
                        {['starter', 'basic', 'growth', 'enterprise'].map((tier) => (
                          <td key={tier} className="py-3.5 px-4 text-center">
                            {row[tier] ? (
                              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FFF0E5] text-[#FF6B00]">
                                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                              </span>
                            ) : (
                              <span className="inline-flex items-center justify-center w-5 h-5 text-stone-300">
                                —
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
