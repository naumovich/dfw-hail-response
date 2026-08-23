'use client';

import React, { useState } from 'react';
import { Phone, Shield, Calendar, Menu, X, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenIntake: () => void;
}

export default function Header({ onOpenIntake }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-navy-950/80 backdrop-blur-md border-b border-brand-500/15">
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-navy-900 px-4 py-1.5 text-xs text-brand-100 flex justify-between items-center border-b border-brand-500/20">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-gold-500/20 text-gold-400 border border-gold-500/30">
              STORM RESPONSE ACTIVE
            </span>
            <span className="hidden sm:inline">DFW Mobile Inspection Units Dispatched Daily Across All North Texas Counties</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-gray-300 hidden md:inline">100% Insurance Claim Concierge</span>
            <a href="tel:4699099171" className="font-bold text-brand-300 hover:text-white flex items-center gap-1">
              <Phone className="w-3 h-3 text-gold-400" />
              <span>469-909-9171</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/20 border border-brand-400/40 group-hover:scale-105 transition-transform">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5">
              <span>DFW HAIL</span>
              <span className="text-brand-400">RESPONSE</span>
            </div>
            <p className="text-[11px] text-gray-400 font-medium tracking-wider uppercase">
              Precision PDR & Refinishing
            </p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-300">
          <a href="#services" className="hover:text-brand-400 transition-colors">Our Services</a>
          <a href="#process" className="hover:text-brand-400 transition-colors">Repair Process</a>
          <a href="#coverage" className="hover:text-brand-400 transition-colors">DFW Service Area</a>
          <a href="#skydiamond" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Sky Diamond Club</span>
          </a>
          <a href="#faq" className="hover:text-brand-400 transition-colors">FAQ</a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="tel:4699099171"
            className="px-4 py-2.5 rounded-lg border border-brand-400/30 text-brand-300 text-sm font-semibold hover:bg-brand-500/10 hover:border-brand-400 transition-all flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden md:inline">24/7 Claims Desk</span>
          </a>
          <button
            onClick={onOpenIntake}
            className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 text-white text-sm font-bold shadow-lg shadow-brand-500/25 hover:from-brand-400 hover:to-brand-500 transition-all flex items-center gap-2 transform active:scale-95"
          >
            <Calendar className="w-4 h-4" />
            <span>Free Inspection</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={onOpenIntake}
            className="sm:hidden px-3 py-1.5 rounded-md bg-brand-500 text-white text-xs font-bold"
          >
            Inspect
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-navy-800 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-brand-400" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-navy-900 border-b border-brand-500/20 px-6 py-5 space-y-4 animate-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-3 text-base font-medium text-gray-200">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-brand-400"
            >
              Our Services
            </a>
            <a
              href="#process"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-brand-400"
            >
              Repair Process
            </a>
            <a
              href="#coverage"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-brand-400"
            >
              DFW Service Area
            </a>
            <a
              href="#skydiamond"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 text-gold-400 font-semibold flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Sky Diamond Auto Club (PPF & Ceramic)
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-brand-400"
            >
              FAQ
            </a>
          </nav>
          <div className="pt-3 border-t border-navy-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenIntake();
              }}
              className="w-full py-3 rounded-lg bg-brand-500 text-white font-bold text-center shadow-lg shadow-brand-500/20"
            >
              Schedule Free Hail Inspection
            </button>
            <a
              href="tel:4699099171"
              className="w-full py-2.5 rounded-lg border border-brand-400/30 text-brand-300 font-semibold text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Claims Desk: 469-909-9171</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
