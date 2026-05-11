import React from 'react';

const BookingHero: React.FC = () => {
  return (
    <section className="pt-32 pb-12 px-6 md:px-8 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto grid grid-cols-12 items-end gap-8">
        <div className="col-span-12 md:col-span-7">
          <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-muted-foreground mb-6 block">
            Reserve Your Date
          </span>
          <h1 className="font-display text-[3rem] md:text-[5.5rem] lg:text-[7rem] font-light italic leading-[0.85] text-foreground">
            Book a<br />
            <span className="not-italic font-semibold">Session.</span>
          </h1>
        </div>
        <div className="col-span-12 md:col-span-5 pb-2">
          <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
            Tell us about your project. We'll confirm availability and send a custom production brief within 24 hours.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BookingHero;