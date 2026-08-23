'use client';

import React from 'react';
import { ShieldCheck, Paintbrush, FileCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface ValuePropsProps {
  onOpenIntake: () => void;
}

export default function ValueProps({ onOpenIntake }: ValuePropsProps) {
  return (
    <section id="services" className="py-24 bg-navy-950 relative overflow-hidden">
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 bg-metallic-grid opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-wider">
            Engineered For Perfection • Built For Convenience
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The <span className="text-metallic-blue">DFW Hail Response</span> Standard
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            We don’t cut corners or compromise your vehicle’s factory integrity. Here is why drivers across North Texas choose our integrated repair and insurance ecosystem.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Pillar 1: PDR */}
          <div className="glass-panel glass-panel-hover p-8 rounded-2xl relative flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-xl bg-brand-500/20 border border-brand-400/30 flex items-center justify-center text-brand-400 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white">Factory-Finish Paintless Dent Repair (PDR)</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Preserve what came from the assembly line. Our certified master PDR technicians gently massage dented metal back to its original OEM contour from behind the panel.
              </p>
              <ul className="space-y-2.5 text-xs text-gray-300 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Preserves original OEM paint & factory clear coat integrity</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>No aftermarket body filler (bondo) or color mismatch risks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Maintains clean vehicle history and protects resale value</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-brand-500/15 flex items-center justify-between">
              <span className="text-xs font-semibold text-brand-400">Master Level PDR</span>
              <button 
                onClick={onOpenIntake}
                className="text-xs font-bold text-white hover:text-brand-300 underline underline-offset-4"
              >
                Inspect Dents →
              </button>
            </div>
          </div>

          {/* Pillar 2: In-House Paint Booth */}
          <div className="glass-panel glass-panel-hover p-8 rounded-2xl relative flex flex-col justify-between group border-gold-500/20">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-xl bg-gold-500/20 border border-gold-400/30 flex items-center justify-center text-gold-400 group-hover:scale-110 transition-transform">
                <Paintbrush className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white">In-House Paint Booth & Severe Damage Facility</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                When catastrophic storms fracture paint or crease heavy body lines beyond PDR limits, we handle complete refinishing on-site in our advanced downdraft spray booth—never outsourced.
              </p>
              <ul className="space-y-2.5 text-xs text-gray-300 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>Computerized spectrophotometer color matching for flawless blending</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>Climate-controlled downdraft booth for zero dust and baked clear coats</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>Zero third-party transit delays or markup—complete quality control</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-gold-500/15 flex items-center justify-between">
              <span className="text-xs font-semibold text-gold-400">100% In-House Facility</span>
              <button 
                onClick={onOpenIntake}
                className="text-xs font-bold text-white hover:text-gold-300 underline underline-offset-4"
              >
                Severe Damage Scope →
              </button>
            </div>
          </div>

          {/* Pillar 3: Insurance Concierge */}
          <div className="glass-panel glass-panel-hover p-8 rounded-2xl relative flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-xl bg-brand-500/20 border border-brand-400/30 flex items-center justify-center text-brand-400 group-hover:scale-110 transition-transform">
                <FileCheck className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white">100% Insurance Claim Concierge</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Filing and negotiating a storm claim can take hours of back-and-forth. Our claim advocates coordinate directly with your carrier, submit digital supplements, and arrange rental vehicles.
              </p>
              <ul className="space-y-2.5 text-xs text-gray-300 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Indoor high-definition optical scans catch dents adjusters miss</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Direct billing with all major Texas insurance providers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Rental car delivery and pickup assistance right at our facility</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-brand-500/15 flex items-center justify-between">
              <span className="text-xs font-semibold text-brand-400">Hassle-Free Direct Billing</span>
              <button 
                onClick={onOpenIntake}
                className="text-xs font-bold text-white hover:text-brand-300 underline underline-offset-4"
              >
                File Claim With Us →
              </button>
            </div>
          </div>

          {/* Pillar 4: White-Glove Hand Wash */}
          <div className="glass-panel glass-panel-hover p-8 rounded-2xl relative flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white">Complimentary Hand Wash & Interior Vacuum</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                The job isn’t complete when the tools go down—it’s complete when you get into a clean, showroom-ready vehicle. Every repaired car receives our signature wash and detail prior to return.
              </p>
              <ul className="space-y-2.5 text-xs text-gray-300 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Multi-stage pH-neutral hand wash & wheel face cleaning</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Thorough interior cabin vacuum and glass streak-free cleaning</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Multi-point final quality control sign-off by a master technician</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-emerald-500/15 flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-400">Included on 100% of Repairs</span>
              <button 
                onClick={onOpenIntake}
                className="text-xs font-bold text-white hover:text-emerald-300 underline underline-offset-4"
              >
                Experience White-Glove →
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
