'use client';

import React, { useState } from 'react';
import { MapPin, Search, CheckCircle, Navigation, Phone, Calendar } from 'lucide-react';
import { DFW_SERVICE_AREAS } from '@/data/serviceAreas';

interface ServiceAreaProps {
  onOpenIntake: () => void;
}

export default function ServiceArea({ onOpenIntake }: ServiceAreaProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAreas = DFW_SERVICE_AREAS.filter(area => 
    area.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    area.county.toLowerCase().includes(searchQuery.toLowerCase()) ||
    area.popularZips.some(zip => zip.includes(searchQuery))
  );

  return (
    <section id="coverage" className="py-24 bg-navy-950 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-wider">
            <Navigation className="w-3.5 h-3.5" />
            North Texas Coverage Hub
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            DFW Hail Damage <span className="text-metallic-blue">Service Areas</span>
          </h2>
          <p className="text-gray-400 text-base">
            We provide rapid on-site mobile inspection units and direct vehicle pickup across all major Dallas–Fort Worth municipalities.
          </p>

          {/* Interactive Search Bar */}
          <div className="pt-4 max-w-md mx-auto relative">
            <Search className="w-5 h-5 text-brand-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by city, county, or zip code (e.g. Plano, 75024)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-navy-900 border border-brand-500/30 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-400 shadow-inner"
            />
          </div>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAreas.length > 0 ? (
            filteredAreas.map((area, idx) => (
              <div 
                key={idx}
                className="glass-panel p-5 rounded-xl border border-brand-500/15 hover:border-brand-400/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-brand-400 shrink-0" />
                      <h3 className="font-bold text-white text-base">{area.name}</h3>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Active
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 mb-3">{area.county}</p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {area.popularZips.slice(0, 4).map((zip) => (
                      <span key={zip} className="px-1.5 py-0.5 rounded bg-navy-900 text-[10px] text-brand-300 font-mono border border-navy-800">
                        {zip}
                      </span>
                    ))}
                    {area.popularZips.length > 4 && (
                      <span className="text-[10px] text-gray-500 px-1">+more</span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-brand-500/10 flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-medium">Response: <span className="text-brand-300 font-bold">{area.avgResponseTime}</span></span>
                  <button
                    onClick={onOpenIntake}
                    className="text-brand-400 hover:text-brand-300 font-bold flex items-center gap-1"
                  >
                    <span>Book</span> →
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-400">
              <p>No specific city matched "{searchQuery}", but we cover the entire 12-county DFW Metroplex!</p>
              <button 
                onClick={onOpenIntake}
                className="mt-4 px-6 py-2 rounded-lg bg-brand-500 text-white text-xs font-bold"
              >
                Schedule Inspection Anywhere in DFW
              </button>
            </div>
          )}
        </div>

        {/* Mobile Dispatch Banner */}
        <div className="mt-12 glass-panel p-6 rounded-2xl border border-brand-500/30 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-brand-950/80 to-navy-950/90">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-brand-500/20 text-brand-400 border border-brand-400/30 flex items-center justify-center shrink-0">
              <Navigation className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Need a Mobile Inspection at Your Home or Office?</h4>
              <p className="text-xs text-gray-300">Our equipped field assessors travel directly to your location with light boards and digital claims tablets.</p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:4699099171"
              className="px-4 py-2.5 rounded-lg border border-brand-400/30 text-brand-300 text-xs font-bold hover:bg-brand-500/10 flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>469-909-9171</span>
            </a>
            <button
              onClick={onOpenIntake}
              className="px-5 py-2.5 rounded-lg bg-brand-500 text-white text-xs font-bold shadow-md shadow-brand-500/25 hover:bg-brand-400 transition-all flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Request Mobile Unit</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
