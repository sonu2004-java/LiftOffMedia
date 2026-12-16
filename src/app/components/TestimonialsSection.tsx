'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const testimonials = [
  {
    logoText: 'AU',
    clientName: 'Amrit Upadhyay',
    role: 'Social Media Manager',
    quote:
      'Had a great experience with Lift Off Media. The studio setup is professional, well-maintained, and equipped with everything needed for high-quality shoots. The team is supportive, responsive, and makes the entire process smooth and hassle-free.\n\nThe overall environment is creative and comfortable, and the quality of the setup really stands out. Definitely a great studio for content creation, brand shoots, and professional productions. Highly recommended!',
  },
  {
    logo: '/assets/images/PM-1777713645290.PNG',
    logoAlt: 'Pilot Mentor company logo',
    clientName: 'Pilot Mentor',
    quote:
      'Their editing team understands pacing, storytelling, and audience retention extremely well. Whether it\'s reels or long-form content, every video is crafted to perform while still maintaining a high-end visual quality.',
  },
  {
    logoText: 'TF',
    clientName: 'Taroop Faridkot',
    role: 'The Financial Educator',
    flag: '/assets/images/canadaflag.png',
    flagAlt: 'Canada flag',
    quote:
      'I’ve been working with Liftoff Media for the past month to help edit my social media posts and create professional visuals for my financial education business. I’ve been very impressed with the quality of their work, creativity, and attention to detail. Their team is responsive, easy to work with, and does a great job turning my ideas into polished, engaging content.\n\nThe visuals and edited posts have helped give my social media a much more professional and consistent look. I would definitely recommend Liftoff Media to any business owner or professional looking to improve their social media presence and branding. Great experience so far, and I look forward to continuing to work with them!',
  },
  {
    logo: '/assets/images/AD__2_-1777713645486.png',
    logoAlt: 'AIRDECK company logo',
    clientName: 'AIRDECK',
    quote:
      'Working with Liftoff Media completely elevated our content quality. The production, lighting, and editing were all handled at a very high level. The team understands exactly what modern content needs, and the final output always feels premium and engaging.',
  },
  {
    logoText: 'G',
    clientName: 'Gurchet',
    flag: '/assets/images/canadaflag.png',
    flagAlt: 'Canada flag',
    quote:
      'Thank you, Liftoff Media! Our urgent video project was completed in just 6½ hours with outstanding quality, professionalism, and communication. Special thanks to the entire team for their incredible support. Highly recommended—we look forward to working with you again!'
,
  },
];

const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const initGSAP = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      if (sectionRef.current) {
        gsap.from(sectionRef.current.querySelectorAll('.testimonial-carousel'), {
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        });
      }
    };
    initGSAP();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-muted-foreground">
            Client Words
          </span>
          <div className="h-[1px] w-16 bg-border" />
        </div>

        {/* Testimonial carousel: two identical sets give a seamless loop */}
        <div className="testimonial-carousel overflow-hidden mb-16">
          <div className="testimonial-track flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex" aria-hidden={copy === 1}>
                {testimonials.map((t) => (
                  <div key={t.clientName} className="flex-shrink-0 pr-6">
                    <div
                      className="testimonial-card w-[82vw] sm:w-[420px] h-full bg-card border border-border p-8 md:p-12 flex flex-col"
                    >
                      <p className="font-display text-xl md:text-2xl font-light italic text-foreground leading-relaxed mb-10 whitespace-pre-line">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div className="flex items-center gap-4 mt-auto pt-8 border-t border-border">
                        <div className="w-14 h-14 overflow-hidden flex-shrink-0 bg-white/5 flex items-center justify-center p-1">
                          {t.logo ? (
                            <Image
                              src={t.logo}
                              alt={t.logoAlt ?? `${t.clientName} logo`}
                              width={56}
                              height={56}
                              className="object-contain grayscale"
                              unoptimized
                            />
                          ) : (
                            <span className="text-lg font-bold text-foreground uppercase">
                              {t.logoText}
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-foreground uppercase tracking-[0.15em] flex items-center gap-2">
                            {t.clientName}
                            {t.flag && (
                              <Image
                                src={t.flag}
                                alt={t.flagAlt ?? ''}
                                width={28}
                                height={28}
                                className="object-contain inline-block"
                                unoptimized
                              />
                            )}
                          </p>
                          {t.role && (
                            <p className="text-xs text-muted-foreground mt-1">{t.role}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .testimonial-track {
            animation: testimonial-scroll 50s linear infinite;
          }
          .testimonial-carousel:hover .testimonial-track,
          .testimonial-carousel:active .testimonial-track {
            animation-play-state: paused;
          }
          @keyframes testimonial-scroll {
            from { transform: translateX(-50%); }
            to { transform: translateX(0); }
          }
          @media (prefers-reduced-motion: reduce) {
            .testimonial-carousel { overflow-x: auto; }
            .testimonial-track { animation: none; }
          }
        `}</style>

        {/* CTA */}
        <div className="border border-border p-10 md:p-16 text-center bg-card">
          <h3 className="font-display text-3xl md:text-5xl font-light italic text-foreground mb-4">
            Ready to create something cinematic?
          </h3>
          <p className="text-sm text-muted-foreground mb-8 max-w-md mx-auto">
            Join brands who trust LiftoffMedia with their most important visual stories.
          </p>
          <Link
            href="/book-now"
            className="inline-block bg-foreground text-background px-12 py-5 text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-accent transition-colors duration-300"
          >
            Book Your Session
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
