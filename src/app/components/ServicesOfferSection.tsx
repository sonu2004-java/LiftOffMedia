'use client';

import React, { useState } from 'react';

type ServiceTab = 'monthly' | 'studio' | 'editing' | 'cad' | 'usd';

/* ---------- Palette (from LiftOff Media Rate Card 2026) ---------- */
const G = {
  bright: '#37C76F', // primary accent / CTA / "most popular"
  a1: '#247943',
  a2: '#237742',
  a3: '#227340',
  a4: '#206C3C',
  a5: '#1D6237',
  a6: '#195530',
  deep: '#144125', // deepest — backgrounds / tints
};

/* ---------- Data (from Rate Card 2026) ---------- */

const monthlyPackages = [
  {
    name: 'Lift',
    price: '₹33,000',
    tagline: 'Founders & creators getting consistent',
    popular: false,
    features: [
      '1 studio shoot / month',
      'Equipment + shooting',
      '12 edited reels',
      '1 long-form video edit',
      'Script writing & modification',
      'Thumbnails',
    ],
  },
  {
    name: 'Climb',
    price: '₹60,000',
    tagline: 'Growing brands scaling their output',
    popular: true,
    features: [
      '2 studio shoots / month',
      'Equipment + shooting',
      '26 edited reels',
      '2 long-form video edits',
      'Script writing & modification',
      'Thumbnails',
    ],
  },
  {
    name: 'Orbit',
    price: '₹85,000',
    tagline: 'High-volume personal brands & D2C',
    popular: false,
    features: [
      '3 studio shoots / month',
      'Equipment + shooting',
      '40 edited reels',
      '3 long-form video edits',
      'Script writing & modification',
      'Thumbnails',
    ],
  },
];

const studioPanels = [
  {
    eyebrow: 'Studio Rental',
    title: 'The space, lit & ready',
    subtitle: 'Lighting included · bring your own crew',
    tiers: [
      { label: '0 – 2 hours', price: '₹3,199' },
      { label: '2 – 4 hours', price: '₹4,999' },
      { label: '4 – 6 hours', price: '₹5,999' },
      { label: '6 – 8 hours', price: '₹7,999' },
    ],
    extra: { label: 'Each additional hour', price: '₹1,500 / hr' },
    note: null as string | null,
  },
  {
    eyebrow: 'Crew + Equipment',
    title: 'Our cinematographers',
    subtitle: 'Upto 2 cameras & mic · we shoot it',
    tiers: [
      { label: '0 – 2 hours', price: '₹3,999' },
      { label: '2 – 4 hours', price: '₹6,999' },
      { label: '4 – 6 hours', price: '₹8,999' },
      { label: '6 – 8 hours', price: '₹10,999' },
    ],
    extra: { label: 'Each additional hour', price: '₹2,999 / hr' },
    note: 'Studio rental billed separately',
  },
];

const studioAddOns = [
  { name: '3rd Camera', detail: 'For the full 3-cam podcast setup', price: '₹499 / hr' },
  { name: 'Teleprompter', detail: 'Read to camera, naturally', price: '₹99 / hr' },
  { name: 'BTS Coverage', detail: 'Shot on DJI Osmo', price: '₹299 / hr' },
];

const spaceAmenities = [
  'Soundproof studio',
  'Upto 3 Cam Setup',
  'Godox lighting',
  'Mics + backup',
  'Waiting room',
  'Green room',
  'Washroom',
  'On-location capable',
];

const editingCards = [
  {
    title: 'Editing',
    subtitle: 'Colourgrade · audio cleanup · AI effects · captions · thumbnail',
    price: null as string | null,
    priceSuffix: '',
    lines: [
      { label: '6 reels / shorts', value: '₹9,000' },
      { label: 'YouTube video · up to 20 min', value: '₹4,000' },
      { label: 'Each additional 10 min', value: '+₹1,500' },
    ],
    note: 'Rates assume footage is supplied or shot with us.',
  },
  {
    title: 'Faceless & AI Video',
    subtitle: 'AI avatar and voice-over — you never face the camera',
    price: null as string | null,
    priceSuffix: '',
    lines: [
      { label: '4 reels / shorts', value: '₹9,000' },
      { label: 'YouTube video · up to 30 min', value: '₹9,000' },
    ],
    note: 'Priced for the paid AI tools & credits required. No piracy — ever.',
  },
  {
    title: 'Social Media Management',
    subtitle: 'Scheduling · scripting · thumbnails · captions · boost management',
    price: '₹15,999' as string | null,
    priceSuffix: '/mo',
    lines: [
      { label: 'Photo posts / stories', value: 'up to 20' },
      { label: 'Reels / shorts', value: '10' },
      { label: 'YouTube videos', value: '2' },
      { label: 'Ad budget', value: 'not included' },
    ],
    note: null as string | null,
  },
  {
    title: 'Website',
    subtitle: 'Custom-designed and launch-ready',
    price: '₹18,999' as string | null,
    priceSuffix: '',
    lines: [
      { label: 'Pages designed', value: 'up to 15' },
      { label: 'Hosting · year 1', value: 'included' },
      { label: 'Domain · year 1', value: 'included' },
      { label: 'Management · year 1', value: 'included' },
    ],
    note: null as string | null,
  },
];

/* ---------- International Rate Card 2026 (CAD / USD) ---------- */

interface IntlCard {
  number: string;
  title: string;
  subtitle?: string;
  price?: string;
  priceSuffix?: string;
  lines?: { label: string; value: string }[];
  includes?: string[];
  deliverables?: string[];
  note?: string;
}

const internationalCAD: IntlCard[] = [
  {
    number: '01',
    title: 'Video Editing',
    subtitle: 'Professional Editing · Color Grading · Audio Cleanup · AI Enhancement · Captions · Thumbnail',
    lines: [
      { label: '6 Reels / Shorts', value: 'CAD $140' },
      { label: 'YouTube Video (up to 20 min)', value: 'CAD $60' },
      { label: 'Every additional 10 minutes', value: '+CAD $22' },
    ],
    note: 'Footage may be supplied by the client or filmed by Liftoff Media.',
  },
  {
    number: '02',
    title: 'AI Video Production',
    subtitle: 'AI Avatar · AI Voice · AI Visuals — No Camera Required',
    lines: [
      { label: '4 AI Reels / Shorts', value: 'CAD $140' },
      { label: 'AI YouTube Video (up to 30 min)', value: 'CAD $140' },
    ],
    note: 'Created using licensed premium AI platforms only.',
  },
  {
    number: '03',
    title: 'Social Media Management',
    price: 'CAD $340',
    priceSuffix: '/ month',
    includes: [
      'Monthly Content Strategy',
      'Content Calendar',
      'Script Writing',
      'Professional Captions',
      'Thumbnail Design',
      'Publishing & Scheduling',
      'Monthly Performance Review',
    ],
    deliverables: [
      'Up to 20 Photo Posts / Stories',
      '10 Reels / Shorts',
      '2 YouTube Videos',
      'Community Support',
      'Ad Spend Not Included',
    ],
  },
  {
    number: '04',
    title: 'Business Website',
    subtitle: 'Starting from',
    price: 'CAD $390',
    priceSuffix: '',
    includes: [
      'Up to 15 Pages',
      'Premium Responsive Design',
      'Hosting (1 Year)',
      'Domain (1 Year)',
      'SSL Certificate',
      'Basic SEO Setup',
      'One-Year Maintenance',
      'Launch Ready',
    ],
  },
];

const internationalUSD: IntlCard[] = [
  {
    number: '01',
    title: 'Video Editing',
    subtitle: 'Professional Editing · Color Grading · Audio Cleanup · AI Enhancement · Captions · Thumbnail',
    lines: [
      { label: '6 Reels / Shorts', value: 'USD $102' },
      { label: 'YouTube Video (up to 20 min)', value: 'USD $44' },
      { label: 'Every additional 10 minutes', value: '+USD $16' },
    ],
    note: 'Footage may be supplied by the client or filmed by Liftoff Media.',
  },
  {
    number: '02',
    title: 'AI Video Production',
    subtitle: 'AI Avatar · AI Voice · AI Visuals — No Camera Required',
    lines: [
      { label: '4 AI Reels / Shorts', value: 'USD $102' },
      { label: 'AI YouTube Video (up to 30 min)', value: 'USD $102' },
    ],
    note: 'Created using licensed premium AI platforms only.',
  },
  {
    number: '03',
    title: 'Social Media Management',
    price: 'USD $249',
    priceSuffix: '/ month',
    includes: [
      'Monthly Content Strategy',
      'Content Calendar',
      'Script Writing',
      'Professional Captions',
      'Thumbnail Design',
      'Publishing & Scheduling',
      'Monthly Performance Review',
    ],
    deliverables: [
      'Up to 20 Photo Posts / Stories',
      '10 Reels / Shorts',
      '2 YouTube Videos',
      'Community Support',
      'Ad Spend Not Included',
    ],
  },
  {
    number: '04',
    title: 'Business Website',
    subtitle: 'Starting from',
    price: 'USD $285',
    priceSuffix: '',
    includes: [
      'Up to 15 Pages',
      'Premium Responsive Design',
      'Hosting (1 Year)',
      'Domain (1 Year)',
      'SSL Certificate',
      'Basic SEO Setup',
      'One-Year Maintenance',
      'Launch Ready',
    ],
  },
];

const tabs: { id: ServiceTab; number: string; label: string }[] = [
  { id: 'monthly', number: '01', label: 'Monthly Packages' },
  { id: 'studio', number: '02', label: 'Studio & Crew' },
  { id: 'editing', number: '03', label: 'Editing, AI & Digital' },
  { id: 'cad', number: '04', label: 'International (CAD)' },
  { id: 'usd', number: '05', label: 'International (USD)' },
];

/* ---------- Small building blocks ---------- */

const FeatureRow: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex items-start gap-2.5 py-1.5">
    <span
      className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center text-[10px] leading-none"
      style={{ color: G.bright }}
    >
      ↑
    </span>
    <span className="text-[13px] text-white/80">{text}</span>
  </li>
);

const IntlPricingGrid: React.FC<{
  cards: IntlCard[];
  currencyLabel: string;
  taxLabel: string;
}> = ({ cards, currencyLabel, taxLabel }) => (
  <div>
    {/* Banner */}
    <div
      className="mb-8 flex items-center justify-between gap-4 px-6 py-4 rounded-xl"
      style={{ backgroundColor: `${G.deep}55`, border: `1px solid ${G.a5}66` }}
    >
      <span style={{ color: G.bright }} className="font-medium text-sm">
        International Rate Card · 2026
      </span>
      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
        {currencyLabel}
      </span>
    </div>

    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
      {cards.map((card) => (
        <div
          key={card.number}
          className="flex flex-col p-6 rounded-xl"
          style={{ backgroundColor: '#0D1210', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div className="flex items-center gap-3 mb-3">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
              style={{ border: `1px solid ${G.bright}`, color: G.bright }}
            >
              {card.number}
            </span>
            <h3 className="text-base font-bold text-white leading-tight">{card.title}</h3>
          </div>

          {card.subtitle && !card.price && (
            <p className="text-[11px] text-white/40 mb-4">{card.subtitle}</p>
          )}

          {card.price && (
            <div className="mb-4">
              {card.subtitle && (
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-1">
                  {card.subtitle}
                </p>
              )}
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold" style={{ color: G.bright }}>
                  {card.price}
                </span>
                {card.priceSuffix && (
                  <span className="text-xs text-white/40 font-medium">{card.priceSuffix}</span>
                )}
              </div>
            </div>
          )}

          {card.lines && (
            <div className="divide-y divide-white/10 mb-2">
              {card.lines.map((l) => (
                <div key={l.label} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="text-[12px] text-white/70">{l.label}</span>
                  <span className="text-[13px] font-bold text-white shrink-0">{l.value}</span>
                </div>
              ))}
            </div>
          )}

          {card.includes && (
            <div className="mb-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] mb-2" style={{ color: G.bright }}>
                Includes
              </p>
              <ul>
                {card.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 py-1">
                    <span className="mt-0.5 text-[11px] leading-none" style={{ color: G.bright }}>
                      ✓
                    </span>
                    <span className="text-[12px] text-white/70">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {card.deliverables && (
            <div className="mt-1 pt-3 border-t border-white/10">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] mb-2 text-white/40">
                Deliverables
              </p>
              <ul>
                {card.deliverables.map((item) => (
                  <li key={item} className="text-[12px] text-white/60 py-1">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {card.note && <p className="text-[11px] text-white/30 mt-auto pt-4">{card.note}</p>}
        </div>
      ))}
    </div>

    {/* Meta row */}
    <div className="grid grid-cols-3 gap-4 text-center">
      <div className="px-4 py-4 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1" style={{ color: '#F5A623' }}>
          {taxLabel}
        </p>
        <p className="text-[12px] text-white/50">Applicable as per client&apos;s country</p>
      </div>
      <div className="px-4 py-4 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1" style={{ color: '#F5A623' }}>
          Booking
        </p>
        <p className="text-[12px] text-white/50">50% advance to get started</p>
      </div>
      <div className="px-4 py-4 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1" style={{ color: '#F5A623' }}>
          Delivery
        </p>
        <p className="text-[12px] text-white/50">Fast turnaround guaranteed</p>
      </div>
    </div>
  </div>
);

const ServicesOfferSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ServiceTab>('monthly');
  const activeMeta = tabs.find((t) => t.id === activeTab)!;

  return (
    <section
      id="services-offer"
      className="relative overflow-hidden py-24 px-6 md:px-8"
      style={{
        background: `radial-gradient(circle at 85% 8%, ${G.deep}55 0%, #05070600 45%), #060907`,
      }}
    >
      {/* decorative concentric rings, echoing the rate card cover */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full"
        style={{ border: `1px solid ${G.deep}88` }}
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full"
        style={{ border: `1px solid ${G.a6}66` }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-white/40">
              What We Offer
            </span>
            <div className="h-[1px] w-16" style={{ backgroundColor: G.a5 }} />
          </div>
          <span className="hidden sm:block text-[10px] font-bold tracking-[0.4em] uppercase text-white/30">
            Rate Card <span style={{ color: G.bright }}>2026</span>
          </span>
        </div>

        <h2 className="font-display text-4xl md:text-6xl font-light italic text-white mb-4">
          Services We Offer
        </h2>
        <p className="text-sm text-white/50 mb-12 max-w-xl">
          Transparent pricing for every service.{' '}
          <span className="text-white font-semibold">Prices starting onwards</span> — final
          quote based on project scope.
        </p>

        {/* Tabs — numbered, matching rate card section headers */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-white/10">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative px-5 py-4 text-left transition-colors duration-200"
              >
                <div className="flex items-baseline gap-2">
                  <span
                    className="text-[11px] font-bold tabular-nums"
                    style={{ color: active ? G.bright : 'rgba(255,255,255,0.35)' }}
                  >
                    {tab.number}
                  </span>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
                      active ? 'text-white' : 'text-white/40'
                    }`}
                  >
                    {tab.label}
                  </span>
                </div>
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px]"
                    style={{ backgroundColor: G.bright }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* ---------------- TAB: MONTHLY PACKAGES ---------------- */}
        {activeTab === 'monthly' && (
          <div>
            <div
              className="mb-8 px-6 py-4 text-sm rounded-xl"
              style={{ backgroundColor: `${G.deep}55`, border: `1px solid ${G.a5}66` }}
            >
              <span style={{ color: G.bright }} className="font-medium">
                Every package includes up to a 3-camera setup, all equipment &amp; our
                cinematographers.
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-5 mb-6">
              {monthlyPackages.map((pkg) => (
                <div
                  key={pkg.name}
                  className="relative flex flex-col p-7 rounded-xl"
                  style={{
                    backgroundColor: pkg.popular ? `${G.deep}44` : '#0D1210',
                    border: pkg.popular ? `1px solid ${G.bright}` : '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {pkg.popular && (
                    <span
                      className="absolute -top-3 left-7 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-black rounded-full"
                      style={{ backgroundColor: G.bright }}
                    >
                      Most Popular
                    </span>
                  )}

                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.3em] mb-3"
                    style={{ color: pkg.popular ? G.bright : 'rgba(255,255,255,0.5)' }}
                  >
                    {pkg.name}
                  </span>

                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold text-white">{pkg.price}</span>
                    <span className="text-sm text-white/40">/ mo</span>
                  </div>

                  <p className="text-[12px] text-white/40 mb-6">{pkg.tagline}</p>

                  <ul className="flex-1">
                    {pkg.features.map((f) => (
                      <FeatureRow key={f} text={f} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Spotlight banner */}
            <div
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 py-5 mb-4 rounded-xl"
              style={{ border: `1px solid ${G.bright}66`, backgroundColor: `${G.deep}33` }}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-bold text-white">Spotlight</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: G.bright }}>
                    On-location
                  </span>
                </div>
                <p className="text-[13px] text-white/50 max-w-xl">
                  A polished brand film shot at your premises — one 2–3 min feature + 4 reels,
                  fully edited. Perfect for showcasing a business, clinic or store.
                </p>
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] mt-2" style={{ color: '#F5A623' }}>
                  Bulk · 4 features for ₹60,000
                </p>
              </div>
              <span className="text-3xl font-bold shrink-0" style={{ color: G.bright }}>
                ₹15,000
              </span>
            </div>

            {/* Talent banner */}
            <div
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 py-5 rounded-xl"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div>
                <p className="text-sm font-bold text-white mb-1">
                  Not camera-friendly? Struggling to find a face?
                </p>
                <p className="text-[13px] text-white/50">
                  We provide models, actors and hosts for your shoots — on-screen talent,
                  sorted.
                </p>
              </div>
              <span className="text-xl font-bold shrink-0" style={{ color: '#F5A623' }}>
                from ₹5,000
              </span>
            </div>
          </div>
        )}

        {/* ---------------- TAB: STUDIO & CREW ---------------- */}
        {activeTab === 'studio' && (
          <div>
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              {studioPanels.map((panel) => (
                <div
                  key={panel.eyebrow}
                  className="p-7 rounded-xl"
                  style={{ backgroundColor: '#0D1210', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="h-[1px] w-4" style={{ backgroundColor: G.bright }} />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: G.bright }}>
                      {panel.eyebrow}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{panel.title}</h3>
                  <p className="text-[12px] text-white/40 mb-5">{panel.subtitle}</p>

                  {panel.note && (
                    <span
                      className="inline-block mb-4 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] rounded-full"
                      style={{ color: '#F5A623', border: '1px solid #F5A62366' }}
                    >
                      {panel.note}
                    </span>
                  )}

                  <div className="divide-y divide-white/10">
                    {panel.tiers.map((t) => (
                      <div key={t.label} className="flex items-center justify-between py-2.5">
                        <span className="text-[13px] text-white/70">{t.label}</span>
                        <span className="text-sm font-bold text-white">{t.price}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between pt-3">
                      <span className="text-[12px] text-white/40">{panel.extra.label}</span>
                      <span className="text-[13px] font-bold" style={{ color: '#F5A623' }}>
                        {panel.extra.price}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add-ons */}
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {studioAddOns.map((a) => (
                <div
                  key={a.name}
                  className="p-5 rounded-xl"
                  style={{ backgroundColor: '#0D1210', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <p className="text-sm font-bold text-white mb-1">{a.name}</p>
                  <p className="text-[12px] text-white/40 mb-3">{a.detail}</p>
                  <p className="text-lg font-bold" style={{ color: G.bright }}>
                    {a.price}
                  </p>
                </div>
              ))}
            </div>

            {/* Discount banner */}
            <div
              className="px-6 py-5 mb-6 rounded-xl"
              style={{ border: '1px solid #F5A62366', backgroundColor: '#F5A62311' }}
            >
              <p className="text-sm font-bold uppercase tracking-[0.1em] mb-1" style={{ color: '#F5A623' }}>
                Studio Rental — 50% Off
              </p>
              <p className="text-[13px] text-white/60">
                when you book our shooting and editing services on the same project. One team,
                end to end.
              </p>
            </div>

            {/* The Space */}
            <div className="p-6 rounded-xl" style={{ backgroundColor: '#0D1210', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="h-[1px] w-4" style={{ backgroundColor: G.bright }} />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: G.bright }}>
                  The Space
                </span>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {spaceAmenities.map((item) => (
                  <span key={item} className="flex items-center gap-2 text-[13px] text-white/70">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: G.bright }} />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ---------------- TAB: EDITING, AI & DIGITAL ---------------- */}
        {activeTab === 'editing' && (
          <div>
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              {editingCards.map((card) => (
                <div
                  key={card.title}
                  className="p-7 rounded-xl"
                  style={{ backgroundColor: '#0D1210', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <h3 className="text-lg font-bold text-white">{card.title}</h3>
                    {card.price && (
                      <span className="text-2xl font-bold shrink-0" style={{ color: G.bright }}>
                        {card.price}
                        <span className="text-xs text-white/40 font-medium">{card.priceSuffix}</span>
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-white/40 mb-5">{card.subtitle}</p>

                  <div className="divide-y divide-white/10">
                    {card.lines.map((l) => (
                      <div key={l.label} className="flex items-center justify-between py-2.5">
                        <span className="text-[13px] text-white/70">{l.label}</span>
                        <span className="text-sm font-bold text-white">{l.value}</span>
                      </div>
                    ))}
                  </div>

                  {card.note && <p className="text-[11px] text-white/30 mt-4">{card.note}</p>}
                </div>
              ))}
            </div>

            {/* The Kit */}
            <div
              className="px-6 py-5 mb-6 rounded-xl"
              style={{ backgroundColor: '#0D1210', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-4" style={{ backgroundColor: G.bright }} />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: G.bright }}>
                  The Kit
                </span>
              </div>
              <p className="text-[13px] text-white/70 mb-1">
                Sony cameras + Sigma lenses · Godox lighting · AKG &amp; Hollyland mics
              </p>
              <p className="text-[11px] text-white/30">
                Licensed software &amp; paid AI tools only — no piracy.
              </p>
            </div>

            {/* Meta row */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="px-4 py-4 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1" style={{ color: '#F5A623' }}>
                  GST
                </p>
                <p className="text-[12px] text-white/50">charged separately</p>
              </div>
              <div className="px-4 py-4 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1" style={{ color: '#F5A623' }}>
                  Booking
                </p>
                <p className="text-[12px] text-white/50">100% advance</p>
              </div>
              <div className="px-4 py-4 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1" style={{ color: '#F5A623' }}>
                  Rates
                </p>
                <p className="text-[12px] text-white/50">valid through 2026</p>
              </div>
            </div>
          </div>
        )}

        {/* ---------------- TAB: INTERNATIONAL (CAD) ---------------- */}
        {activeTab === 'cad' && (
          <IntlPricingGrid cards={internationalCAD} currencyLabel="Canada · CAD" taxLabel="GST / Taxes" />
        )}

        {/* ---------------- TAB: INTERNATIONAL (USD) ---------------- */}
        {activeTab === 'usd' && (
          <IntlPricingGrid cards={internationalUSD} currencyLabel="USA & Global · USD" taxLabel="Taxes" />
        )}

        {/* Footnote */}
        <p className="text-[11px] text-white/30 mt-8 tracking-[0.05em]">
          * Prices starting onwards. Final pricing may vary based on project requirements,
          location, and duration. — {activeMeta.label}
        </p>
      </div>
    </section>
  );
};

export default ServicesOfferSection;