'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface FormState {
  serviceType: string;
  packageTier: string;
  preferredDate: string;
  preferredTime: string;
  projectDescription: string;
  name: string;
  email: string;
  phone: string;
  company: string;
}



const initialForm: FormState = {
  serviceType: '',
  packageTier: '',
  preferredDate: '',
  preferredTime: '',
  projectDescription: '',
  name: '',
  email: '',
  phone: '',
  company: '',
};

const serviceOptions = [
  { value: 'shooting', label: 'Video Shooting', price: '' },
  { value: 'editing', label: 'Post-Production Editing', price: ' ' },
  { value: 'rental', label: 'Studio Rental', price: ' ' },
  { value: 'full', label: 'Full Production Package', price: ' ' },
];

const packageOptions = [
  { value: 'shooting & rental', label: 'shooting & rental' },
  { value: 'editing', label: 'editing' },
  { value: 'SMM', label: 'SMM' },
];

const timeOptions = [
 '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
];

const BookingForm: React.FC = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const selectedService = serviceOptions.find((s) => s.value === form.serviceType);
  const selectedPackage = packageOptions.find((p) => p.value === form.packageTier);

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.serviceType) newErrors.serviceType = 'Select a service';
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Valid email required';
    if (!form.preferredDate) newErrors.preferredDate = 'Select a date';
    if (!form.projectDescription.trim()) newErrors.projectDescription = 'Describe your project';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // ✅ Existing validation (unchanged)
  if (!validate()) return;

  try {
    // ✅ NEW: Sending form data to your API
    const res = await fetch("/api/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      // ✅ IMPORTANT: sending ALL form fields
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,

        // 🔥 EXTRA (you already have these — good upgrade)
        serviceType: form.serviceType,
        packageTier: form.packageTier,
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
        projectDescription: form.projectDescription,
      }),
    });

    const result = await res.json();

    // ✅ NEW: success handling
    if (result.success) {
      setSubmitted(true); // existing success UI
    } else {
      alert("Failed to send. Try again.");
    }

  } catch (error) {
    console.error("Error:", error);

    // ❗ NEW: error handling
    alert("Something went wrong.");
  }
};

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (submitted) {
    return (
      <section className="py-24 px-6 md:px-8 bg-background">
        <div className="max-w-2xl mx-auto text-center">
          <div className="border border-foreground/20 p-12 md:p-20">
            <div className="w-16 h-16 border border-foreground mx-auto mb-8 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-light italic text-foreground mb-4">
              Request Received
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Thank you, <span className="text-foreground font-semibold">{form.name}</span>.
              We&apos;ll review your project details and confirm availability within 24 hours.
            </p>
            <p className="text-[12px] text-muted-foreground mb-10">
              Confirmation sent to <span className="text-foreground">{form.email}</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => { setSubmitted(false); setForm(initialForm); }}
                className="border border-border text-foreground px-8 py-4 text-[11px] font-bold uppercase tracking-[0.3em] hover:border-foreground/50 transition-colors"
              >
                Book Another
              </button>
              <Link
                href="/portfolio"
                className="bg-foreground text-background px-8 py-4 text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-accent transition-colors text-center"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-8 lg:gap-16">
          {/* Form — Left */}
          <div className="col-span-12 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              {/* Service Type */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-4">
                  Service Type *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {serviceOptions.map((opt) => (
                    <button
                      type="button"
                      key={opt.value}
                      onClick={() => {
                        setForm((prev) => ({ ...prev, serviceType: opt.value }));
                        setErrors((prev) => ({ ...prev, serviceType: undefined }));
                      }}
                      className={`text-left p-4 border transition-all duration-200 ${
                        form.serviceType === opt.value
                          ? 'border-foreground bg-foreground/5'
                          : 'border-border hover:border-foreground/30'
                      }`}
                    >
                      <p className="text-[13px] font-semibold text-foreground">{opt.label}</p>
                      <p className="text-[11px] text-muted-foreground mt-1">{opt.price}</p>
                    </button>
                  ))}
                </div>
                {errors.serviceType && (
                  <p className="text-red-400 text-[11px] mt-2">{errors.serviceType}</p>
                )}
              </div>

              {/* Package */}
              <div>
                <label htmlFor="packageTier" className="block text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-4">
                  Package
                </label>
                <select
                  id="packageTier"
                  name="packageTier"
                  value={form.packageTier}
                  onChange={handleChange}
                  className="w-full bg-input border border-border text-foreground text-sm px-4 py-4 focus:outline-none focus:border-foreground/50 transition-colors appearance-none"
                >
                  <option value="">Select a package (optional)</option>
                  {packageOptions.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="preferredDate" className="block text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-4">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    id="preferredDate"
                    name="preferredDate"
                    value={form.preferredDate}
                    onChange={handleChange}
                    min="2026-05-02"
                    className={`w-full bg-input border text-foreground text-sm px-4 py-4 focus:outline-none focus:border-foreground/50 transition-colors ${
                      errors.preferredDate ? 'border-red-700/60' : 'border-border'
                    }`}
                  />
                  {errors.preferredDate && (
                    <p className="text-red-400 text-[11px] mt-2">{errors.preferredDate}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="preferredTime" className="block text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-4">
                    Preferred Start Time
                  </label>
                  <select
                    id="preferredTime"
                    name="preferredTime"
                    value={form.preferredTime}
                    onChange={handleChange}
                    className="w-full bg-input border border-border text-foreground text-sm px-4 py-4 focus:outline-none focus:border-foreground/50 transition-colors appearance-none"
                  >
                    <option value="">Select time</option>
                    {timeOptions.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project Description */}
              <div>
                <label htmlFor="projectDescription" className="block text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-4">
                  Project Description *
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  value={form.projectDescription}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your project — goals, references, deliverables, timeline..."
                  className={`w-full bg-input border text-foreground text-sm px-4 py-4 focus:outline-none focus:border-foreground/50 transition-colors resize-none placeholder:text-muted-foreground/50 ${
                    errors.projectDescription ? 'border-red-700/60' : 'border-border'
                  }`}
                />
                {errors.projectDescription && (
                  <p className="text-red-400 text-[11px] mt-2">{errors.projectDescription}</p>
                )}
              </div>

              {/* Contact Info */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-4">
                  Contact Information
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Full Name *"
                      className={`w-full bg-input border text-foreground text-sm px-4 py-4 focus:outline-none focus:border-foreground/50 transition-colors placeholder:text-muted-foreground/50 ${
                        errors.name ? 'border-red-700/60' : 'border-border'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-[11px] mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Company / Brand"
                      className="w-full bg-input border border-border text-foreground text-sm px-4 py-4 focus:outline-none focus:border-foreground/50 transition-colors placeholder:text-muted-foreground/50"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email Address *"
                      className={`w-full bg-input border text-foreground text-sm px-4 py-4 focus:outline-none focus:border-foreground/50 transition-colors placeholder:text-muted-foreground/50 ${
                        errors.email ? 'border-red-700/60' : 'border-border'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-[11px] mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className="w-full bg-input border border-border text-foreground text-sm px-4 py-4 focus:outline-none focus:border-foreground/50 transition-colors placeholder:text-muted-foreground/50"
                    />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-foreground text-background py-5 text-[12px] font-bold uppercase tracking-[0.4em] hover:bg-accent transition-colors duration-300"
              >
                Submit Booking Request →
              </button>

              <p className="text-[11px] text-muted-foreground text-center">
                We respond within 24 hours. No payment required until booking is confirmed.
              </p>
            </form>
          </div>
          

          <div className="col-span-12 lg:col-span-5 space-y-8">

              {/* Studio info */}
              <div className="border border-border bg-card p-8 space-y-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground">
                  Studio Details
                </p>
                <div className="space-y-3">
                  {[
                    { label: 'Location', value: 'D460 First floor,Ramphal Chowk, Block D, Sector 7 Dwarka, New Delhi, 110077' },
                    { label: 'Hours', value: 'Mon–Sun, 10:00 AM – 5:00 PM' },
                    
                    { label: 'Contact', value: 'connect.liftoff@gmail.com' },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-[0.25em] mb-1">{item.label}</p>
                      <p className="text-[13px] text-foreground font-medium">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* What's included */}
              <div className="border border-border bg-card p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-5">
                  Every Session Includes
                </p>
                <ul className="space-y-3">
                  {[
                    'Professional-grade camera & lens kit',
                    'Full lighting & grip package',
                    'Dedicated production coordinator',
                    'Secure file delivery within 48hrs',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[13px] text-foreground/70">
                      <span className="w-1 h-1 rounded-full bg-foreground/40 flex-shrink-0 mt-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              {/* hi */}
<div className="bg-gray text-white py-16 px-6 flex justify-center ">
  <div className="max-w-md w-full text-center border border-border bg-card p-8">

    {/* WhatsApp Logo */}
    <div className="flex justify-center mb-6
    ">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp"
        className="w-12 h-12"
      />
    </div>

    {/* Heading */}
    <h2 className="text-2xl font-semibold mb-4">
      Call Us to Book
    </h2>

    {/* Paragraph */}
    <p className="text-gray-400 text-sm mb-8">
      Speak directly with our team to discuss your project requirements and schedule your session.
    </p>

    {/* WhatsApp Button */}
    <a
      href="https://wa.me/918986886588?text=Hi%20I%20want%20to%20book%20a%20session"
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
    >
      Chat on WhatsApp
    </a>

  </div>
</div>
            </div>
          </div>  
        </div>
    </section>
  );
};

export default BookingForm;