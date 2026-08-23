'use client';

import React from 'react';
import { ShieldCheck, Sparkles, CheckCircle2, ArrowRight, Phone, Clock, FileText } from 'lucide-react';

interface HeroProps {
  onOpenIntake: () => void;
}

export default function Hero({ onOpenIntake }: HeroProps) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Ambient background light glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-brand-500/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[350px] bg-gold-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-950/80 border border-brand-400/30 text-brand-300 text-xs sm:text-sm font-semibold shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Serving All Dallas–Fort Worth & Surrounding North Texas Counties</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15]">
            Dallas–Fort Worth’s <br className="hidden sm:inline" />
            <span className="text-metallic-blue">Precision Hail Repair</span> Specialists.
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
            <strong className="text-white font-semibold">Restore your vehicle’s factory integrity without the friction.</strong> We combine master-level Paintless Dent Repair (PDR) with an advanced in-house paint booth, handle 100% of your insurance claim from start to finish, and return your vehicle immaculately detailed.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenIntake}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-500 via-brand-600 to-brand-700 text-white font-bold text-base shadow-xl shadow-brand-500/30 hover:shadow-brand-500/50 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 group border border-brand-300/30"
            >
              <span>Schedule Free Hail Assessment</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-brand-200" />
            </button>

            <a
              href="tel:4699099171"
              className="w-full sm:w-auto px-7 py-4 rounded-xl glass-panel text-white font-semibold text-base hover:bg-white/10 hover:border-brand-400/50 transition-all flex items-center justify-center gap-2.5"
            >
              <Phone className="w-5 h-5 text-gold-400" />
              <span>469-909-9171</span>
            </a>
          </div>

          {/* 4 Core Value Highlights (Checkpoints) */}
          <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-3 text-left">
            <div className="p-3 rounded-lg bg-navy-900/60 border border-brand-500/15 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">Factory OEM Finish</p>
                <p className="text-[11px] text-gray-400">Non-invasive master PDR</p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-navy-900/60 border border-brand-500/15 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">In-House Paint Booth</p>
                <p className="text-[11px] text-gray-400">No outsourcing delays</p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-navy-900/60 border border-brand-500/15 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">100% Claim Handling</p>
                <p className="text-[11px] text-gray-400">Zero insurance stress</p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-navy-900/60 border border-brand-500/15 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">Free Hand Wash</p>
                <p className="text-[11px] text-gray-400">& interior vacuum return</p>
              </div>
            </div>
          </div>

          {/* Trust Banner Bar */}
          <div className="pt-6 border-t border-brand-500/15 flex flex-wrap items-center justify-around gap-6 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-400" />
              <span>Written Lifetime Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-400" />
              <span>Approved by All Major Texas Carriers</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-400" />
              <span>Fast 3–5 Day Turnaround on Approved Claims</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
