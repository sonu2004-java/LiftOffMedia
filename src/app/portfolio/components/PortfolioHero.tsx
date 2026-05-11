import React from 'react';

const PortfolioHero: React.FC = () => {
  return (
    <section className="pt-32 pb-16 px-6 md:px-8 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-12 md:col-span-8">
            <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-muted-foreground mb-6 block">
              Our Work
            </span>
            <h1 className="font-display text-[3.5rem] md:text-[6rem] lg:text-[8rem] font-light italic leading-[0.85] text-foreground">
              The<br />
              <span className="not-italic font-semibold">Portfolio</span>
            </h1>
          </div>
          <div className="col-span-12 md:col-span-4 pb-2">
            <p className="text-sm text-muted-foreground leading-relaxed">
              90+ projects spanning brand films, product campaigns, documentary series, and social content — all shot and edited in-house.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioHero;