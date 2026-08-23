'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Shield } from 'lucide-react';

interface ContactSectionProps {
  onOpenIntake: () => void;
}

export default function ContactSection({ onOpenIntake }: ContactSectionProps) {
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <section id="contact" className="py-24 bg-navy-950 relative border-t border-brand-500/15">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Direct Info & Claim Hotline */}
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-wider">
                Direct Contact & Support
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Connect with Our <br />
                <span className="text-metallic-blue">DFW Claims Team</span>
              </h2>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                Have questions about your insurance policy, deductible, or damage scope? Speak directly with our senior automotive claims desk or drop by our facility.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              <div className="glass-panel p-4 rounded-xl border border-brand-500/20 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-brand-500/20 border border-brand-400/30 flex items-center justify-center text-brand-400 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">24/7 Storm Response Line</p>
                  <a href="tel:4699099171" className="text-lg font-bold text-white hover:text-brand-300">
                    469-909-9171
                  </a>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-brand-500/20 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-brand-500/20 border border-brand-400/30 flex items-center justify-center text-brand-400 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Claims & Estimates Email</p>
                  <a href="mailto:claims@dfwhailresponse.com" className="text-base font-bold text-white hover:text-brand-300">
                    claims@dfwhailresponse.com
                  </a>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-brand-500/20 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-brand-500/20 border border-brand-400/30 flex items-center justify-center text-brand-400 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Primary Facility & Paint Booth</p>
                  <p className="text-sm font-bold text-white">
                    Dallas–Fort Worth Metroplex, TX
                  </p>
                  <p className="text-xs text-gray-400">Mobile units dispatched across 12 North Texas counties</p>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-brand-500/20 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-brand-500/20 border border-brand-400/30 flex items-center justify-center text-brand-400 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Operating Hours</p>
                  <p className="text-sm font-bold text-white">Mon – Fri: 7:30 AM – 6:30 PM</p>
                  <p className="text-xs text-gray-400">Saturday: 8:00 AM – 3:00 PM | Sun: Emergency Dispatch</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-brand-950/60 border border-brand-500/30 flex items-center gap-3">
              <Shield className="w-5 h-5 text-brand-400 shrink-0" />
              <p className="text-xs text-gray-300">
                <strong className="text-white">Insurance Protection:</strong> Filing a comprehensive hail damage claim does not raise your auto insurance rates under Texas Insurance Code.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Quick Inquiry Form */}
          <div className="glass-panel p-8 rounded-2xl border border-brand-500/30 shadow-2xl relative">
            {formSent ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Received!</h3>
                <p className="text-sm text-gray-300 max-w-sm mx-auto">
                  A representative will reach out to you within 30 minutes during operating hours.
                </p>
                <button
                  onClick={() => setFormSent(false)}
                  className="px-6 py-2 rounded-lg bg-navy-800 text-brand-300 text-xs font-semibold hover:bg-navy-700"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-white mb-2">Quick Message or Question</h3>
                <p className="text-xs text-gray-400 mb-4">
                  Prefer a fast callback? Send us a quick note below or use the assessment wizard above for a full quote.
                </p>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-4 py-2.5 text-white text-sm focus:border-brand-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="(214) 555-0144"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-4 py-2.5 text-white text-sm focus:border-brand-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="sarah@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-4 py-2.5 text-white text-sm focus:border-brand-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">How can we assist you?</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about the storm date, vehicle damage, or any insurance questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-4 py-2.5 text-white text-sm focus:border-brand-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold text-sm shadow-lg shadow-brand-500/25 hover:from-brand-400 hover:to-brand-500 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Direct Message</span>
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={onOpenIntake}
                    className="text-xs text-brand-300 hover:text-white underline underline-offset-4"
                  >
                    Or open full 4-step damage intake wizard →
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
