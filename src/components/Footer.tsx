'use client';

import React from 'react';
import { Shield, Phone, Mail, MapPin, Sparkles, Heart } from 'lucide-react';

interface FooterProps {
  onOpenIntake: () => void;
}

export default function Footer({ onOpenIntake }: FooterProps) {
  return (
    <footer className="bg-navy-950 border-t border-brand-500/20 text-gray-400 text-xs">
      {/* Main Footer Links */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center border border-brand-400/40 text-white font-bold">
                <Shield className="w-5 h-5" />
              </div>
              <div className="text-lg font-black tracking-tight text-white">
                DFW HAIL <span className="text-brand-400">RESPONSE</span>
              </div>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed max-w-sm">
              North Texas’s trusted auto hail restoration center. Master-level Paintless Dent Repair, in-house downdraft spray booth, 100% insurance claim handling, and lifetime workmanship warranties.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="px-2.5 py-1 rounded bg-brand-950 border border-brand-500/30 text-[11px] text-brand-300 font-semibold">
                Written Lifetime Warranty
              </span>
              <span className="px-2.5 py-1 rounded bg-gold-500/10 border border-gold-500/30 text-[11px] text-gold-400 font-semibold">
                100% In-House Facility
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">Restoration Services</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-brand-300 transition-colors">Paintless Dent Repair (PDR)</a></li>
              <li><a href="#services" className="hover:text-brand-300 transition-colors">In-House Paint Booth Refinishing</a></li>
              <li><a href="#services" className="hover:text-brand-300 transition-colors">100% Insurance Claim Concierge</a></li>
              <li><a href="#services" className="hover:text-brand-300 transition-colors">Mobile Field Assessments</a></li>
              <li><a href="#services" className="hover:text-brand-300 transition-colors">Complimentary Wash & Vacuum</a></li>
            </ul>
          </div>

          {/* Sister Company */}
          <div className="space-y-3">
            <h4 className="font-bold text-gold-400 uppercase tracking-wider text-xs flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sky Diamond Auto Club</span>
            </h4>
            <ul className="space-y-2">
              <li><a href="#skydiamond" className="hover:text-gold-300 transition-colors">Paint Protection Film (PPF)</a></li>
              <li><a href="#skydiamond" className="hover:text-gold-300 transition-colors">Multi-Stage Paint Correction</a></li>
              <li><a href="#skydiamond" className="hover:text-gold-300 transition-colors">9H Professional Ceramic Coatings</a></li>
              <li><a href="#skydiamond" className="hover:text-gold-300 transition-colors">Post-Repair Protection Bundles</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">Direct Support</h4>
            <div className="space-y-2">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-400" />
                <a href="tel:4699099171" className="text-white hover:text-brand-300 font-bold">469-909-9171</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-400" />
                <span className="text-gray-300">claims@dfwhailresponse.com</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-400 shrink-0 mt-0.5" />
                <span className="text-gray-300">Serving Dallas, Fort Worth, Plano, Frisco, Arlington & all DFW</span>
              </p>
            </div>
            <button
              onClick={onOpenIntake}
              className="mt-3 w-full py-2 bg-brand-500 hover:bg-brand-400 text-white font-bold rounded-lg text-xs transition-all shadow-md"
            >
              Book Inspection Now
            </button>
          </div>

        </div>

        {/* Legal Strip */}
        <div className="mt-12 pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <div>
            © {new Date().getFullYear()} DFW Hail Response. All rights reserved. Registered automotive repair facility in Texas.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-gray-400">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-gray-400">Warranty Coverage</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
