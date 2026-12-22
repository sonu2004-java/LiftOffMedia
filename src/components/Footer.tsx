import React from 'react';
import Link from 'next/link';


const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
        
          <span className="font-display text-base tracking-[0.2em] uppercase font-light text-foreground">
            LiftOffMedia
          </span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-8 text-[12px] font-semibold tracking-[0.25em] uppercase text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <Link href="/portfolio" className="hover:text-foreground transition-colors">Portfolio</Link>
          <Link href="/book-now" className="hover:text-foreground transition-colors">Book Now</Link>
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          
        </div>

        {/* Social + Copyright */}
        <div className="flex items-center gap-6 text-muted-foreground">
          <a
            href="https://www.instagram.com/liftoffmedia.in/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
            aria-label="Instagram"
          >
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <defs>
                <linearGradient id="ig-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FEDA75" />
                  <stop offset="25%" stopColor="#FA7E1E" />
                  <stop offset="50%" stopColor="#D62976" />
                  <stop offset="75%" stopColor="#962FBF" />
                  <stop offset="100%" stopColor="#4F5BD5" />
                </linearGradient>
              </defs>
              <g stroke="url(#ig-gradient)">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </g>
            </svg>
          </a>
          <a
            href="https://www.youtube.com/@Lift_off_media"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
            aria-label="YouTube"
          >
<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#FF0000" d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58Z" />
              <polygon fill="#FFFFFF" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
            </svg>
          </a>
          <span className="text-[11px] tracking-[0.3em] uppercase opacity-40">
            © 2026 LiftOffMedia
          </span>
        </div>
      </div>

      {/* Address */}
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-border flex justify-center">
        <a
          href="https://maps.app.goo.gl/k4G1yuAVAe4Wunk6A"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[12px] tracking-[0.1em] text-center hover:opacity-80 transition-opacity"
          style={{ color: '#37C76F' }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          D460 First floor, Ramphal Chowk, Block D, Sector 7 Dwarka, New Delhi, 110077
        </a>
      </div>
    </footer>
  );
};

export default Footer;
