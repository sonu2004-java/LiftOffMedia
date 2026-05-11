'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';


interface Service {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
  alt: string;
  cta: string;
}

const services: Service[] = [
{
  number: '01',
  title: 'Video Shooting',
  subtitle: 'On-Location & Studio',
  description:
  'Full-service cinematic video production with professional-grade cameras, lighting rigs, and a crew that understands your brand\u2019s visual language.',
  features: ['4K/6K Cinema Cameras', 'Professional Lighting Setup', 'Drone Aerial Coverage', 'Multi-camera Setups'],
  image:
  "https://images.unsplash.com/photo-1596980787832-29e21ef1cb8c",
  alt: 'Cinematographer adjusting camera on tripod in a dark studio, dramatic side lighting, professional video equipment',
  cta: 'Book a Shoot'
},
{
  number: '02',
  title: 'Post-Production',
  subtitle: 'Editing & Color',
  description:
  'From raw footage to final cut — color grading, motion graphics, sound design, and export-ready delivery within your deadline.',
  features: ['DaVinci Resolve Color Grade', 'Motion Graphics & VFX', 'Sound Design & Mix', '24hr Rush Delivery'],
  image:
  "https://img.rocket.new/generatedImages/rocket_gen_img_1c3a43fd0-1767406344190.png",
  alt: 'Video editor at workstation with multiple monitors showing color grading software, dark editing suite, blue screen glow',
  cta: 'Get a Quote'
},
{
  number: '03',
  title: 'Studio Rental',
  subtitle: 'Full-Day & Half-Day',
  description:
  'A fully equipped studio featuring a comfortable waiting area and a dedicated makeup room, designed to ensure a smooth and professional experience for every client.',
  features: ['Modular Cyc Wall', 'Full Grip & Electric', 'Green Room & Makeup'],
  image:
  "https://img.rocket.new/generatedImages/rocket_gen_img_169b69d9a-1772689422606.png",
  alt: 'Large professional photography and video studio interior, white cyc wall, professional lighting equipment, dark ceiling grid',
  
}];


const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const initGSAP = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%'
          },
          y: 60,
          opacity: 0,
          duration: 1,
          delay: i * 0.15,
          ease: 'power3.out'
        });

        // Image reveal per card
        const overlay = card.querySelector('.reveal-overlay') as HTMLElement;
        const img = card.querySelector('img') as HTMLElement;
        if (overlay && img) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: 'top 80%' }
          });
          tl.to(overlay, { xPercent: 101, duration: 1.4, ease: 'power4.inOut' }).
          to(img, { scale: 1, duration: 1.4, ease: 'power4.out' }, '-=1.4');
        }
      });
    };
    initGSAP();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 px-6 md:px-8 bg-background">
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-20 flex-wrap gap-6">
          <div>
            <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-muted-foreground mb-4 block">
              What We Do
            </span>
            <h2 className="font-display text-[2.5rem] md:text-[4rem] font-light italic leading-[0.9] text-foreground">
              Our <span className="not-italic font-semibold">Services</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground leading-relaxed self-end">
            End-to-end production — from concept to final delivery.
          </p>
        </div>

        {/* Service Cards */}
        <div className="space-y-6">
          {services.map((service, i) =>
          <div
            key={service.number}
            ref={(el) => {cardRefs.current[i] = el;}}
            className="service-card group grid grid-cols-12 gap-0 overflow-hidden opacity-100">
            
              {/* Image */}
              <div
              className={`col-span-12 md:col-span-4 ${i % 2 === 1 ? 'md:order-2' : ''} relative`}>
              
                <div className="aspect-[4/3] md:aspect-auto md:h-full image-reveal min-h-[240px]">
                  <div className="reveal-overlay" />
                  <img
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-full object-cover"
                  style={{ transform: 'scale(1.3)' }} />
                
                  <div className="absolute inset-0 bg-background/20" />
                </div>
              </div>

              {/* Content */}
              <div
              className={`col-span-12 md:col-span-8 ${i % 2 === 1 ? 'md:order-1' : ''} p-8 md:p-12 flex flex-col justify-between`}>
              
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-[10px] font-black text-muted-foreground">{service.number}</span>
                    <div className="h-[1px] w-8 bg-border" />
                    <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-muted-foreground">
                      {service.subtitle}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl md:text-5xl font-light italic text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-lg mb-8">
                    {service.description}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Link
                  href="/book-now"
                  className="text-[11px] font-bold uppercase tracking-[0.3em] border-b border-foreground/30 pb-1 hover:border-foreground text-foreground transition-colors">
                  
                    {service.cta}
                  </Link>
                  <span className="text-muted-foreground">→</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default ServicesSection;