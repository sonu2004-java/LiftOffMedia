import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import ServicesSection from '@/app/components/ServicesSection';
import ServicesOfferSection from '@/app/components/ServicesOfferSection';
import ShowcaseSection from '@/app/components/ShowcaseSection';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import CTAStrip from '@/app/components/CTAStrip';
import TeamCarousel from "../../src/components/TeamCarousel";

export default function HomePage() {
  return (
    <main className="bg-background min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <ServicesOfferSection />
      <ShowcaseSection />
      <TeamCarousel />
      <TestimonialsSection />
      <CTAStrip />
      <Footer />
    </main>
  );
}