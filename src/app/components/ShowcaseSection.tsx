'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const stats = [
{ value: '90+', label: 'Projects Delivered' },
{ value: '45+', label: 'In Production' },
{ value: '99%', label: 'Client Retention' },
{ value: '4K', label: 'Max Resolution' }];


const ShowcaseSection: React.FC = () => {
  const bgImgRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initGSAP = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      if (bgImgRef.current) {
        gsap.to(bgImgRef.current, {
          scrollTrigger: {
            trigger: bgImgRef.current.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          },
          y: '-18%',
          ease: 'none'
        });
      }

      if (titleRef.current) {
        gsap.from(titleRef.current, {
          scrollTrigger: { trigger: titleRef.current, start: 'top 70%' },
          y: 80,
          opacity: 0,
          duration: 1.4,
          ease: 'power4.out'
        });
      }

      if (contentRef.current) {
        gsap.from(contentRef.current, {
          scrollTrigger: { trigger: contentRef.current, start: 'top 75%' },
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
      }
    };
    initGSAP();
  }, []);

  return (
    <section className="relative h-[110vh] overflow-hidden flex items-center">
      {/* Noise overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")"
        }} />
      

      {/* Background image — parallax */}
      <div className="absolute inset-0 z-0">
        <img
          ref={bgImgRef}
          src="https://images.unsplash.com/photo-1702126952821-7594583cf0fb"
          alt="Film crew on set in a dark cinematic environment, dramatic low-key lighting, shadowy atmosphere, deep blacks"
          className="w-full h-[140%] object-cover"
          style={{ filter: 'brightness(0.3) contrast(1.15)' }} />
        
        {/* Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/30 to-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-8 lg:col-span-7">
            <h2
              ref={titleRef}
              className="font-display text-[3.5rem] md:text-[7rem] lg:text-[9rem] italic leading-[0.8] mb-12 text-white"
              style={{ opacity: 1 }}>
              
              The<br />
              <span className="not-italic font-semibold pl-0 md:pl-16">Work</span>
            </h2>
            <div ref={contentRef} style={{ opacity: 1 }}>
              <p className="text-lg font-light leading-relaxed max-w-xl text-white/60 border-l border-white/20 pl-6 mb-10">
                Every frame is intentional. From brand films to documentary series — we bring the same cinematic precision to every project, regardless of scale.
              </p>
              <Link
                href="/portfolio"
                className="group relative w-fit border border-white/30 px-10 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-white overflow-hidden inline-block hover:border-white transition-colors">
                
                <span className="relative z-10">View Full Portfolio</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:border-t md:border-white/10 md:pt-12">
          {stats.map((stat) =>
          <div key={stat.label} className="text-center md:text-left md:pr-12">
              <p className="font-display text-4xl md:text-5xl font-light italic text-white mb-2">
                {stat.value}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/40">
                {stat.label}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Decorative vertical text */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-10 hidden lg:block opacity-20">
        <span className="vertical-text text-white text-[9px]">
          ContentStudio · Cinematic Production
        </span>
      </div>
    </section>);

};

export default ShowcaseSection;