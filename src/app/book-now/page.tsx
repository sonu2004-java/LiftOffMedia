import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingHero from '@/app/book-now/components/BookingHero';
import BookingForm from '@/app/book-now/components/BookingForm';

export default function BookNowPage() {
  return (
    <main className="bg-background min-h-screen">
      <Header />
      <BookingHero />
      <BookingForm />
      <Footer />
    </main>
  );
}