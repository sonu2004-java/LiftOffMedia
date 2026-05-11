'use client';

import React, { useState } from 'react';

type ServiceTab = 'shooting' | 'editing' | 'Social Media Managemant';

const shootingData = [
  { service: 'Quarter day shoot (0-3 hrs)', details: 'Light + Mic ', price: '₹2,999' },
  { service: 'Half day Shoot (3-6 hrs)', details: 'Light + Mic', price: '₹4,999' },
  { service: 'Full day Rental (6-9 hrs)', details: 'Light + Mic', price: '₹6,999' },
  { service: 'Video Shooting (0-3 hrs)', details: 'Camera + Crew + Mic + Lights', price: '₹4,999' },
  { service: 'Video Shooting (3-6 hrs)', details: 'Camera + Crew + Mic + Lights', price: '₹8,999' },
  { service: 'Video Shooting (6-9 hrs)', details: 'Camera + Crew + Mic + Lights', price: '₹10,999' },
];

const editingData = [
  { service: 'Short Reel (< 2 min)', details: '4 Reels/Shots', price: '₹3,999' },
  { service: 'Long Form Video (20 min)', details: 'Full Post Production', price: '₹3,999' },
];

const smmData = [
  { service: 'Posts', details: '30 Posts / Month + Basic Captions', price: '₹11,999/mth' },
  
];

const tabs: { id: ServiceTab; label: string }[] = [
  { id: 'shooting', label: 'Shooting & Rental' },
  { id: 'editing', label: 'Editing' },
  { id: 'smm', label: 'Social Media Management' },
];

const tableData: Record<ServiceTab, { service: string; details: string; price: string }[]> = {
  shooting: shootingData,
  editing: editingData,
  smm: smmData,
};

const ServicesOfferSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ServiceTab>('shooting');

  const rows = tableData[activeTab];

  return (
    <section id="services-offer" className="py-24 px-6 md:px-8 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-muted-foreground">
            What We Offer
          </span>
          <div className="h-[1px] w-16 bg-border" />
        </div>
        <h2 className="font-display text-4xl md:text-6xl font-light italic text-foreground mb-4">
          Services We Offer
        </h2>
        <p className="text-sm text-muted-foreground mb-12 max-w-xl">
          Transparent pricing for every service. <span className="text-foreground font-semibold">Prices starting onwards</span> — final quote based on project scope.
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 text-[11px] font-bold uppercase tracking-[0.25em] transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-foreground text-background'
                  : 'border border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-background">
                <th className="text-left px-6 py-4 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground w-1/2">
                  Service
                </th>
                <th className="text-left px-6 py-4 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground hidden sm:table-cell">
                  Details
                </th>
                <th className="text-right px-6 py-4 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                  Price*
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-border/50 transition-colors hover:bg-background/50 ${
                    i % 2 === 0 ? 'bg-card' : 'bg-background/30'
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-foreground">{row.service}</td>
                  <td className="px-6 py-4 text-muted-foreground hidden sm:table-cell">{row.details}</td>
                  <td className="px-6 py-4 text-right font-bold text-foreground tracking-wide">{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footnote */}
        <p className="text-[11px] text-muted-foreground mt-4 tracking-[0.1em]">
          * Prices starting onwards. Final pricing may vary based on project requirements, location, and duration.
        </p>
      </div>
    </section>
  );
};

export default ServicesOfferSection;
