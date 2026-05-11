import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PortfolioHero from '@/app/portfolio/components/PortfolioHero';
import PortfolioGallery from '@/app/portfolio/components/VideoGallery';

export default function PortfolioPage() {
  return (
    <main className="bg-background min-h-screen">
      <Header />
      <PortfolioHero />
      <PortfolioGallery />
      <Footer />
    </main>
  );
}