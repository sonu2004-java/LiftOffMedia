'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';


const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'bg-background/90 backdrop-blur-md border-b border-border' : 'bg-transparent'
        }`}
      >
        
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Left links — desktop */}
         
          <div className="hidden md:flex items-center gap-8 text-[11px] font-semibold tracking-[0.3em] uppercase text-muted-foreground">
             <span  className=' flex'>
  <img src="/assets/images/flag.png" alt="indianflag" className="h-9 w-auto" />
  <img src="/assets/images/canadaflag.png" alt="canadaflag" className="h-9 w-auto" />
              </span>
            <Link href="/" className="nav-link hover:text-foreground transition-colors">Home</Link>
            <Link href="/portfolio" className="nav-link hover:text-foreground transition-colors">Portfolio</Link>
          </div>

          {/* Logo — center */}
          <div className="flex items-center gap-3 md:absolute md:left-1/2 md:-translate-x-1/2">
            <Image
              src="/assets/images/LO-1777713645378.png"
              alt="LiftoffMedia logo"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
            <span className="md:hidden lg:inline font-display text-lg tracking-[0.2em] uppercase font-light text-foreground">
              Liftoff Media
            </span>
          </div>

          {/* Right links — desktop */}
          <div className="hidden md:flex items-center gap-8 text-[11px] font-semibold tracking-[0.3em] uppercase text-muted-foreground">
            <a href="#services" className="nav-link hover:text-foreground transition-colors">Services</a>
            <Link
              href="/book-now"
              className="border border-foreground text-foreground px-5 py-2 text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-foreground hover:text-background transition-all duration-300"
            >
              Book Now
            </Link>
          </div>

          {/* Hamburger — mobile */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 z-60"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/95 backdrop-blur-md flex flex-col items-center justify-center gap-10"
          onClick={() => setMenuOpen(false)}
        >
          <Link href="/" className="font-display text-4xl italic font-light text-foreground" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/portfolio" className="font-display text-4xl italic font-light text-foreground" onClick={() => setMenuOpen(false)}>Portfolio</Link>
          <a href="#services" className="font-display text-4xl italic font-light text-foreground" onClick={() => setMenuOpen(false)}>Services</a>
          <Link
            href="/book-now"
            className="mt-4 border border-foreground text-foreground px-10 py-4 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-foreground hover:text-background transition-all duration-300"
            onClick={() => setMenuOpen(false)}
          >
            Book Now
          </Link>
        </div>
      )}
    </>
  );
};

export default Header;
