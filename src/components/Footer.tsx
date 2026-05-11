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
            className="hover:text-foreground transition-colors text-[11px] tracking-[0.3em] uppercase"
            aria-label="Instagram"
          >
            IG
          </a>
          <a
            href="https://www.youtube.com/@Lift_off_media"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors text-[11px] tracking-[0.3em] uppercase"
            aria-label="Vimeo"
          >
            YT
          </a>
          <span className="text-[11px] tracking-[0.3em] uppercase opacity-40">
            © 2026 LiftOffMedia
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;