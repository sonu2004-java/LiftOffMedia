'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';



const HeroSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
const [muted, setMuted] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLDivElement>(null);
  const initiated = useRef(false);

  useEffect(() => {
    if (initiated.current) return;
    initiated.current = true;

    let gsap: typeof import('gsap').gsap;
    let ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;

    const initGSAP = async () => {
      const gsapModule = await import('gsap');
      const stModule = await import('gsap/ScrollTrigger');
      gsap = gsapModule.gsap;
      ScrollTrigger = stModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const tl = gsap.timeline({ delay: 0.3 });

      // Image reveal
      if (overlayRef.current) {
        tl.to(overlayRef.current, {
          xPercent: 101,
          duration: 1.6,
          ease: 'power4.inOut'
        });
      }

      if (imgRef.current) {
        tl.to(
          imgRef.current,
          { scale: 1, duration: 1.6, ease: 'power4.out' },
          '-=1.6'
        );
      }

      // Title reveal
      if (titleRef.current) {
        tl.from(
          titleRef.current,
          { y: 80, opacity: 0, duration: 1.2, ease: 'power4.out' },
          '-=0.8'
        );
      }

      // Content reveal
      if (contentRef.current) {
        tl.from(
          contentRef.current,
          { y: 40, opacity: 0, duration: 1, ease: 'power3.out' },
          '-=0.8'
        );
      }

      // Scroll line loop
      if (scrollLineRef.current) {
        gsap.to(scrollLineRef.current, {
          yPercent: 200,
          repeat: -1,
          duration: 1.5,
          ease: 'power1.inOut'
        });
      }
    };

    initGSAP();
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-8 pt-20 overflow-hidden bg-background">
      {/* Decorative background text */}
      <span className="hero-bg-text top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none absolute italic">
        STUDIO
      </span>

      {/* Noise overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")"
        }} />
      

      {/* Main grid */}
      <div className="relative z-10 grid grid-cols-12 gap-4 items-center max-w-7xl mx-auto w-full">
        {/* Left content */}
        <div className="col-span-12 md:col-span-5 order-2 md:order-1 mt-10 md:mt-0">
          <span className="text-[10px] font-bold tracking-[0.5em] uppercase mb-6 block text-muted-foreground">
            Est. 2024 · NEW DELHI, INDIA
          </span>

          <h1
            ref={titleRef}
            className="font-display text-[3.5rem] md:text-[5.5rem] lg:text-[7rem] leading-[0.85] font-light italic mb-8 text-foreground"
            style={{ opacity: 1 }}>
            
            Frame<br />
            <span className="not-italic font-semibold">Every</span><br />
            Story.
          </h1>

          <div ref={contentRef} style={{ opacity: 1 }}>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground mb-10">
              Cinematic video production, precision editing, and studio rental — built for brands and creators who refuse to compromise on quality.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/book-now"
                className="bg-foreground text-background px-10 py-4 text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-accent transition-colors duration-300">
                
                Book a Session
              </Link>
              <Link
                href="/portfolio"
                className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors">
                
                <span className="w-10 h-[1px] bg-current" />
                View Work
              </Link>
            </div>
          </div>
        </div>

        {/* Right image */}
        <div className="col-span-12 md:col-span-7 order-1 md:order-2">
          <div className="relative w-full aspect-[4/5] md:aspect-[3/4] overflow-hidden image-reveal">
            <div ref={overlayRef} className="reveal-overlay" />

            <div className="w-full h-full flex items-center justify-center">
            <div className="w-full max-w-[500px] aspect-[9/16] rounded-xl overflow-hidden relative group">

  <video
  ref={(el) => {
    videoRef.current = el;
    // @ts-ignore
    imgRef.current = el;
  }}
  src="/assets/images/Studio.mp4"
  autoPlay
  loop
  muted
  playsInline
  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-700"
  style={{ transform: 'scale(0.5)' }}
/>

  {/* Mute / Unmute Button */}
  <button
    onClick={() => {
      if (videoRef.current) {
        videoRef.current.muted = !videoRef.current.muted;
        setMuted(videoRef.current.muted);
      }
    }}
    className="absolute top-1/2 left-4 z-30 bg-black/60 text-white text-[10px] px-5 py-5 rounded backdrop-blur-sm hover:bg-black/80 transition"
  >
    {muted ? 'Unmute' : 'Mute'}
  </button>

</div>
</div>

            
            {/* Scrim for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent" />
            {/* Bottom label */}
            <div className="absolute bottom-8 right-8 z-20 opacity-60">
              <span className="text-[10px] tracking-[0.4em] uppercase text-white">
                Behind the Lens
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Vertical editorial text */}
      <div className="absolute left-4 bottom-24 z-10 hidden md:block">
        <div className="vertical-text text-muted-foreground text-[9px] flex items-center gap-4">
          <span className="w-1 h-1 rounded-full bg-foreground" />
          ContentStudio · 2026 · Cinematic Production
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        <span className="text-[9px] tracking-[0.5em] uppercase text-muted-foreground">Scroll</span>
        <div className="w-[1px] h-12 bg-border relative overflow-hidden">
          <div
            ref={scrollLineRef}
            className="absolute top-0 left-0 w-full h-full bg-foreground -translate-y-full" />
          
        </div>
      </div>
    </section>);

};

export default HeroSection;