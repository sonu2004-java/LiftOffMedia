'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

interface PricingTier {
  name: string;
  price: string;
  unit: string;
  description: string;
  features: string[];
  cta: string;
  featured: boolean;
}

const tiers: PricingTier[] = [
  {
    name: 'Essentials',
    price: '$650',
    unit: '/ half day',
    description: 'Perfect for solo creators and small brand campaigns.',
    features: [
      '4-hour studio session',
      '1 camera operator',
      'Basic lighting setup',
      'Up to 3 final edited clips',
      '1080p delivery',
      'Email support',
    ],
    cta: 'Book Essentials',
    featured: false,
  },
  {
    name: 'Production',
    price: '$1,800',
    unit: '/ full day',
    description: 'Our most popular package for brand films and campaigns.',
    features: [
      '8-hour studio session',
      '2-person crew (DP + AC)',
      'Full lighting & grip package',
      'Up to 10 final edited clips',
      '4K delivery + raw files',
      'Color grade included',
      'Priority 48hr turnaround',
      'Dedicated account manager',
    ],
    cta: 'Book Production',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: '',
    description: 'Ongoing retainers and multi-day productions for agencies.',
    features: [
      'Multi-day productions',
      'Full crew & equipment',
      'Dedicated producer',
      'Unlimited revisions',
      'Motion graphics & VFX',
      'White-label deliverables',
    ],
    cta: 'Contact Us',
    featured: false,
  },
];

const PricingSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const initGSAP = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: 'top 88%' },
          y: 50,
          opacity: 0,
          duration: 0.9,
          delay: i * 0.12,
          ease: 'power3.out',
        });
      });
    };
    initGSAP();
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-24 px-6 md:px-8 bg-secondary border-y border-border"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="pill-tag inline-block mb-6">Packages & Sessions</span>
          <h2 className="font-display text-[2.5rem] md:text-[4.5rem] font-light italic text-foreground leading-[0.9]">
            Simple <span className="not-italic font-semibold">Pricing.</span>
          </h2>
          <p className="text-sm text-muted-foreground mt-4 max-w-md mx-auto leading-relaxed">
            No hidden fees. Every package includes studio access, professional crew, and delivery.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier, i) => (
            <div
              key={tier.name}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`opacity-100 relative flex flex-col ${
                tier.featured
                  ? 'border border-foreground bg-card scale-[1.03] z-10 shadow-[0_0_60px_rgba(245,245,245,0.04)]'
                  : 'border border-border bg-card hover:border-foreground/30 transition-colors'
              } p-8 md:p-10`}
            >
              {tier.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-foreground text-background px-4 py-1 text-[9px] font-black uppercase tracking-[0.3em]">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground mb-2">
                  {tier.name}
                </h3>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="font-display text-4xl md:text-5xl font-light text-foreground">
                    {tier.price}
                  </span>
                  {tier.unit && (
                    <span className="text-sm text-muted-foreground font-medium">{tier.unit}</span>
                  )}
                </div>
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  {tier.description}
                </p>
              </div>

              <ul className="space-y-3 mb-10 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[13px] text-foreground/80">
                    <span className="w-1 h-1 rounded-full bg-foreground/50 flex-shrink-0 mt-2" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/book-now"
                className={`w-full text-center py-4 text-[11px] font-bold uppercase tracking-[0.3em] transition-all duration-300 ${
                  tier.featured
                    ? 'bg-foreground text-background hover:bg-accent'
                    : 'border border-border text-foreground hover:border-foreground hover:bg-foreground/5'
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-[12px] text-muted-foreground mt-10">
          All packages include equipment, crew, and post-production. Studio rental available separately from $250/hr.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;