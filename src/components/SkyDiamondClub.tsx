'use client';

import React from 'react';
import { Sparkles, Shield, Droplets, Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface SkyDiamondClubProps {
  onOpenIntake: () => void;
}

export default function SkyDiamondClub({ onOpenIntake }: SkyDiamondClubProps) {
  const services = [
    {
      icon: Shield,
      title: "Self-Healing Paint Protection Film (PPF)",
      desc: "Optically clear, high-impact thermoplastic urethane film that protects front clips, rocker panels, and hoods from rock chips, road gravel, and scratching.",
      benefits: ["Heat-activated self-healing technology", "Stain & bird acid resistant", "Preserves pristine factory paint"]
    },
    {
      icon: Droplets,
      title: "Multi-Stage Paint Correction",
      desc: "Precision dual-action machine polishing that safely levels clear coat imperfections, permanently eliminating swirl marks, holograms, wash marring, and oxidation.",
      benefits: ["Deep mirror-like reflection", "Eliminates up to 95% of paint defects", "Crucial prep before ceramic or PPF"]
    },
    {
      icon: Award,
      title: "Professional Nano-Ceramic Coatings",
      desc: "Extreme hydrophobic 9H+ ceramic protection that bonds to your vehicle's surface, creating a slick barrier against UV degradation, tree sap, and harsh road chemicals.",
      benefits: ["Ultra-hydrophobic water beading", "Effortless routine maintenance", "Multi-year gloss warranty"]
    }
  ];

  return (
    <section id="skydiamond" className="py-24 bg-gradient-to-b from-navy-950 via-[#0a0f1d] to-navy-950 relative overflow-hidden">
      {/* Gold Ambient Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-brand-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            Sister Company Spotlight
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Elevate & Shield with <br />
            <span className="text-metallic-gold">Sky Diamond Auto Club</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Repaired from hail? <strong className="text-white">Now make it bulletproof against the elements.</strong> Discerning clients and automotive enthusiasts can seamlessly transition from repair to studio-grade surface protection under one unified roof.
          </p>
        </div>

        {/* 3 Services Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                className="glass-panel p-8 rounded-2xl border border-gold-500/20 hover:border-gold-400/50 transition-all flex flex-col justify-between group hover:shadow-2xl hover:shadow-gold-500/10"
              >
                <div>
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-600/10 border border-gold-400/30 flex items-center justify-center text-gold-400 mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {item.benefits.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gold-500/15 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gold-400">Studio Grade</span>
                  <button
                    onClick={onOpenIntake}
                    className="text-xs font-bold text-white group-hover:text-gold-300 flex items-center gap-1"
                  >
                    <span>Bundle with Repair</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-gold-400" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Seamless Bundle Callout Banner */}
        <div className="mt-12 glass-panel p-8 rounded-2xl border border-gold-500/30 bg-gradient-to-r from-navy-950 via-[#131105] to-navy-950 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-left">
            <span className="text-xs font-bold text-gold-400 tracking-wider uppercase">Exclusive Client Privilege</span>
            <h4 className="text-xl sm:text-2xl font-black text-white">Save Time & Bundle Your Post-Hail Protection</h4>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              When your vehicle is already at our facility for hail restoration, save on prep costs by applying PPF or ceramic coatings before your vehicle ever touches the open road again.
            </p>
          </div>
          <button
            onClick={onOpenIntake}
            className="shrink-0 px-8 py-4 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 font-black text-sm shadow-xl shadow-gold-500/25 hover:from-gold-400 hover:to-gold-500 hover:scale-[1.02] transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-navy-950" />
            <span>Request Sky Diamond Add-On</span>
          </button>
        </div>

      </div>
    </section>
  );
}
