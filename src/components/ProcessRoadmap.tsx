'use client';

import React from 'react';
import { Search, ShieldAlert, Wrench, Sparkles, ArrowRight } from 'lucide-react';

interface ProcessRoadmapProps {
  onOpenIntake: () => void;
}

export default function ProcessRoadmap({ onOpenIntake }: ProcessRoadmapProps) {
  const steps = [
    {
      num: "01",
      icon: Search,
      title: "Rapid 360° Optical Assessment",
      desc: "We perform an indoor high-definition light-board inspection to document every millimeter of dent depth and surface impact across every panel.",
      badge: "Mobile or In-Shop"
    },
    {
      num: "02",
      icon: ShieldAlert,
      title: "Insurance Claim & Supplement Advocacy",
      desc: "Our claims desk coordinates directly with your insurance adjuster, ensuring all hidden storm damage is approved without out-of-pocket surprises.",
      badge: "100% Direct Billing"
    },
    {
      num: "03",
      icon: Wrench,
      title: "Precision PDR & In-House Refinishing",
      desc: "Senior master technicians massage metal back to original OEM contours, executing in-house paint booth blending if severe creasing or paint fractures occurred.",
      badge: "OEM Factory Finish"
    },
    {
      num: "04",
      icon: Sparkles,
      title: "QC Inspection, Hand Wash & Delivery",
      desc: "Your vehicle undergoes a multi-point quality check, receives a complimentary multi-stage hand wash and interior vacuum, and is returned with a Lifetime Warranty.",
      badge: "Showroom Ready"
    }
  ];

  return (
    <section id="process" className="py-24 bg-navy-900 border-t border-b border-brand-500/15 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-wider">
            Seamless & Transparent
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            From Storm Damage to <span className="text-metallic-blue">Showroom Condition</span>
          </h2>
          <p className="text-gray-400 text-base">
            Our 4-step streamlined roadmap takes the stress out of hail restoration.
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div key={idx} className="glass-panel p-6 rounded-2xl relative flex flex-col justify-between group border-brand-500/20 hover:border-brand-400/50 transition-all">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black text-brand-500/30 group-hover:text-brand-400/60 transition-colors font-mono">
                      {s.num}
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-brand-950 border border-brand-500/30 text-brand-300">
                      {s.badge}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-400/20 flex items-center justify-center text-brand-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed">{s.desc}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-brand-500/10">
                  <span className="text-[11px] font-semibold text-brand-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Step {idx + 1} of 4 <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={onOpenIntake}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold text-sm shadow-xl shadow-brand-500/20 hover:scale-[1.02] transition-all"
          >
            Start Your Step 1 Assessment Now
          </button>
        </div>

      </div>
    </section>
  );
}
