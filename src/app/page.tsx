'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import IntakeModal from '@/components/IntakeModal';
import ValueProps from '@/components/ValueProps';
import ProcessRoadmap from '@/components/ProcessRoadmap';
import ServiceArea from '@/components/ServiceArea';
import SkyDiamondClub from '@/components/SkyDiamondClub';
import ContactSection from '@/components/ContactSection';
import FaqSection from '@/components/FaqSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  const [isIntakeOpen, setIsIntakeOpen] = useState(false);

  const handleOpenIntake = () => {
    setIsIntakeOpen(true);
  };

  const handleCloseIntake = () => {
    setIsIntakeOpen(false);
  };

  return (
    <main className="min-h-screen flex flex-col bg-navy-950 text-white font-sans antialiased selection:bg-brand-500 selection:text-white">
      {/* Fixed Header */}
      <Header onOpenIntake={handleOpenIntake} />

      {/* Hero Section with Live CTAs */}
      <Hero onOpenIntake={handleOpenIntake} />

      {/* Core Value Pillars: PDR, In-House Paint Booth, 100% Insurance Handling, Free Wash/Vacuum */}
      <ValueProps onOpenIntake={handleOpenIntake} />

      {/* 4-Step Transparent Repair Process */}
      <ProcessRoadmap onOpenIntake={handleOpenIntake} />

      {/* DFW Service Area Highlights & Live Coverage Map */}
      <ServiceArea onOpenIntake={handleOpenIntake} />

      {/* Sister Company Callout: Sky Diamond Auto Club (PPF, Correction, Ceramic) */}
      <SkyDiamondClub onOpenIntake={handleOpenIntake} />

      {/* FAQ Accordion */}
      <FaqSection />

      {/* Interactive Contact & Quick Quote Form */}
      <ContactSection onOpenIntake={handleOpenIntake} />

      {/* Comprehensive Footer */}
      <Footer onOpenIntake={handleOpenIntake} />

      {/* Interactive Customer Intake Wizard Modal */}
      <IntakeModal isOpen={isIntakeOpen} onClose={handleCloseIntake} />
    </main>
  );
}
