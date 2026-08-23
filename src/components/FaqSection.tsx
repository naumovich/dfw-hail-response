'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "Will filing a hail damage claim increase my insurance rates in Texas?",
      a: "No. In the state of Texas, hail damage is categorized under 'Comprehensive Coverage' (an Act of God or environmental event). State insurance regulations prohibit carriers from raising your individual rates due to non-fault weather damage."
    },
    {
      q: "Why is Paintless Dent Repair (PDR) better than conventional body shop repair?",
      a: "PDR is non-invasive and preserves your original factory OEM paint. Traditional body shops sand off factory clear coats, apply polyester body filler (bondo), and respray aftermarket paint, which can cause color mismatches, diminish vehicle value, and show up negatively on vehicle history reports."
    },
    {
      q: "What happens if my paint is cracked or the hail dent is too deep for PDR?",
      a: "Unlike mobile-only PDR companies that must outsource heavy damage, DFW Hail Response operates our own dedicated in-house downdraft spray booth and computerized spectrophotometer color matching system. We handle both PDR and high-end paint restoration under one roof."
    },
    {
      q: "How does the 100% Insurance Claim Concierge work?",
      a: "You simply initiate the claim and provide us your claim number. We handle adjuster meetings, perform indoor digital optical scans, submit all necessary supplement paperwork so no dent is missed, coordinate your rental vehicle, and bill your carrier directly."
    },
    {
      q: "What is included in the complimentary hand wash & vacuum?",
      a: "Before handing back your vehicle, our detailing team performs a multi-stage hand wash, cleans wheels and glass, and conducts a thorough interior vacuum and cabin wipe-down so your car returns looking and feeling showroom-ready."
    },
    {
      q: "Can I bundle Sky Diamond Auto Club protection (PPF / Ceramic) with my hail repair?",
      a: "Yes! Since your vehicle is already clean and dent-free in our facility, bundling Paint Protection Film (PPF) or a 9H ceramic coating through Sky Diamond Auto Club eliminates duplicate prep labor and saves both time and cost."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-navy-900 border-t border-brand-500/15 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            Transparent Answers
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Frequently Asked <span className="text-metallic-blue">Questions</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Everything you need to know about Texas hail claims, PDR, paint booth repair, and warranties.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={index}
                className={`glass-panel rounded-xl border transition-all overflow-hidden ${
                  isOpen ? 'border-brand-400/50 bg-navy-950/70' : 'border-brand-500/15'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-bold text-sm sm:text-base text-white">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-brand-300' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-navy-800 pt-3 animate-in fade-in-50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
