import React from 'react';
import Link from 'next/link';

const CTAStrip: React.FC = () => {
  return (
    <div className="bg-foreground text-background py-6 px-6 ">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <Link
          href="/book-now"
          className="border border-background text-background px-8 py-3 text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-background hover:text-foreground transition-all duration-300 flex-shrink-0"
        >
          Reserve Your Date →
        </Link>
        <Link
          href="mailto:connect.liftoff@gmail.com?subject=Booking&body=Hi, I want to book a session"
          className="border border-background text-background px-8 py-3 text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-background hover:text-foreground transition-all duration-300 flex-shrink-0"
        >connect.liftoff@gmail.com
        </Link>
      </div>
      
    </div>
  );
};

export default CTAStrip;