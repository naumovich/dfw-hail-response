'use client';

import React, { useState } from 'react';
import { 
  X, CheckCircle2, ChevronRight, ChevronLeft, Car, Shield, 
  Calendar, Upload, Sparkles, AlertCircle, Phone, Check, MapPin
} from 'lucide-react';
import { INSURANCE_PROVIDERS } from '@/data/serviceAreas';

interface IntakeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function IntakeModal({ isOpen, onClose }: IntakeModalProps) {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [claimTicketId, setClaimTicketId] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    vehicleYear: '2023',
    vehicleMake: '',
    vehicleModel: '',
    vinOrPlate: '',
    affectedPanels: [] as string[],
    damageSeverity: 'Moderate (Noticeable dents)',
    glassDamage: false,
    paintCracked: false,
    insuranceCarrier: 'State Farm',
    claimFiled: 'Yes, Claim Open',
    claimNumber: '',
    needsRentalCar: true,
    fullName: '',
    phoneNumber: '',
    email: '',
    zipCode: '',
    serviceType: 'Mobile Inspection (We come to you)',
    preferredDate: '',
    notes: '',
  });

  if (!isOpen) return null;

  const panelsList = [
    'Hood', 'Roof', 'Trunk / Tailgate', 'Driver Front Fender', 
    'Passenger Front Fender', 'Driver Side Doors', 'Passenger Side Doors', 
    'Quarter Panels', 'Roof Rails / Pillars'
  ];

  const togglePanel = (panel: string) => {
    setFormData(prev => ({
      ...prev,
      affectedPanels: prev.affectedPanels.includes(panel)
        ? prev.affectedPanels.filter(p => p !== panel)
        : [...prev.affectedPanels, panel]
    }));
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Simulate submission
      const randomTicket = 'DFW-' + Math.floor(100000 + Math.random() * 900000);
      setClaimTicketId(randomTicket);
      setIsSubmitted(true);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const resetAndClose = () => {
    setStep(1);
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-2xl bg-navy-900 border border-brand-500/30 rounded-2xl shadow-2xl shadow-brand-500/20 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-navy-950 px-6 py-4 border-b border-brand-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-500/20 border border-brand-400/30 flex items-center justify-center text-brand-400">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Free Hail Damage Assessment & Intake</h3>
              <p className="text-xs text-brand-300">100% Insurance Claim Concierge & Zero Obligation</p>
            </div>
          </div>
          <button 
            onClick={resetAndClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-navy-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-Step Progress Indicator */}
        {!isSubmitted && (
          <div className="px-6 pt-4 pb-2 bg-navy-900/50 border-b border-navy-800">
            <div className="flex items-center justify-between text-xs font-semibold text-gray-400 mb-2">
              <span className={step >= 1 ? 'text-brand-400 font-bold' : ''}>1. Vehicle Info</span>
              <span className={step >= 2 ? 'text-brand-400 font-bold' : ''}>2. Damage Profile</span>
              <span className={step >= 3 ? 'text-brand-400 font-bold' : ''}>3. Insurance</span>
              <span className={step >= 4 ? 'text-brand-400 font-bold' : ''}>4. Schedule</span>
            </div>
            <div className="w-full bg-navy-800 h-1.5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6">
          {isSubmitted ? (
            /* Submission Success Screen */
            <div className="text-center py-6 space-y-6 animate-in zoom-in-95">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                <Check className="w-8 h-8" />
              </div>
              <div>
                <span className="px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold border border-brand-400/30">
                  Assessment Request Confirmed
                </span>
                <h3 className="text-2xl font-black text-white mt-3">We’ve Received Your Damage Profile!</h3>
                <p className="text-sm text-gray-300 max-w-md mx-auto mt-2">
                  Your reference confirmation ID is <span className="text-brand-400 font-mono font-bold">{claimTicketId}</span>. A senior DFW claim specialist is reviewing your file now.
                </p>
              </div>

              {/* Summary Box */}
              <div className="bg-navy-950 p-4 rounded-xl border border-brand-500/20 text-left text-xs space-y-2 text-gray-300 max-w-lg mx-auto">
                <p className="font-semibold text-white border-b border-navy-800 pb-1.5 flex items-center justify-between">
                  <span>Inspection Details</span>
                  <span className="text-gold-400 font-bold">Complimentary Wash & Vacuum Included</span>
                </p>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div><span className="text-gray-500">Vehicle:</span> {formData.vehicleYear} {formData.vehicleMake} {formData.vehicleModel}</div>
                  <div><span className="text-gray-500">Carrier:</span> {formData.insuranceCarrier}</div>
                  <div><span className="text-gray-500">Service:</span> {formData.serviceType}</div>
                  <div><span className="text-gray-500">Location / Zip:</span> {formData.zipCode}</div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={resetAndClose}
                  className="px-8 py-3 rounded-xl bg-brand-500 text-white font-bold hover:bg-brand-400 transition-all shadow-lg shadow-brand-500/25"
                >
                  Done / Return to Site
                </button>
              </div>
            </div>
          ) : (
            /* Wizard Steps */
            <div>
              {/* STEP 1: VEHICLE DETAILS */}
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in-50">
                  <div className="flex items-center gap-2 text-white font-bold text-base">
                    <Car className="w-5 h-5 text-brand-400" />
                    <span>Tell us about your vehicle</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">Year</label>
                      <input
                        type="text"
                        placeholder="e.g. 2023"
                        value={formData.vehicleYear}
                        onChange={(e) => setFormData({ ...formData, vehicleYear: e.target.value })}
                        className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-3 py-2 text-white text-sm focus:border-brand-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">Make</label>
                      <input
                        type="text"
                        placeholder="e.g. Ford, BMW"
                        value={formData.vehicleMake}
                        onChange={(e) => setFormData({ ...formData, vehicleMake: e.target.value })}
                        className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-3 py-2 text-white text-sm focus:border-brand-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">Model</label>
                      <input
                        type="text"
                        placeholder="e.g. F-150, X5"
                        value={formData.vehicleModel}
                        onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                        className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-3 py-2 text-white text-sm focus:border-brand-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      VIN or License Plate (Optional for fast carrier lookup)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 1HGCR2F83HA..."
                      value={formData.vinOrPlate}
                      onChange={(e) => setFormData({ ...formData, vinOrPlate: e.target.value })}
                      className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-3 py-2 text-white text-sm focus:border-brand-400 focus:outline-none"
                    />
                  </div>

                  <div className="p-3 rounded-lg bg-brand-950/60 border border-brand-500/20 text-xs text-brand-300 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                    <span>Every repaired vehicle receives our signature hand wash & interior detail upon pickup.</span>
                  </div>
                </div>
              )}

              {/* STEP 2: DAMAGE PROFILE */}
              {step === 2 && (
                <div className="space-y-4 animate-in fade-in-50">
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Select Affected Panels (Tap all that apply):</h4>
                    <p className="text-xs text-gray-400 mb-2">This helps our adjusters calculate preliminary PDR vs refinishing scope.</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {panelsList.map((panel) => {
                        const isSelected = formData.affectedPanels.includes(panel);
                        return (
                          <button
                            key={panel}
                            type="button"
                            onClick={() => togglePanel(panel)}
                            className={`px-3 py-2 rounded-lg text-xs font-medium text-left border transition-all ${
                              isSelected
                                ? 'bg-brand-500/20 border-brand-400 text-white font-bold'
                                : 'bg-navy-950 border-navy-800 text-gray-300 hover:border-brand-500/30'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span>{panel}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-brand-400" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <label className="flex items-center gap-2 p-2.5 rounded-lg bg-navy-950 border border-navy-800 text-xs text-gray-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.glassDamage}
                        onChange={(e) => setFormData({ ...formData, glassDamage: e.target.checked })}
                        className="rounded text-brand-500 focus:ring-0"
                      />
                      <span>Windshield / Glass Cracked</span>
                    </label>
                    <label className="flex items-center gap-2 p-2.5 rounded-lg bg-navy-950 border border-navy-800 text-xs text-gray-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.paintCracked}
                        onChange={(e) => setFormData({ ...formData, paintCracked: e.target.checked })}
                        className="rounded text-brand-500 focus:ring-0"
                      />
                      <span>Paint Chipped / Broken</span>
                    </label>
                  </div>

                  <div className="p-3 border border-dashed border-brand-500/30 rounded-xl text-center bg-navy-950/40">
                    <Upload className="w-6 h-6 text-brand-400 mx-auto mb-1" />
                    <p className="text-xs font-medium text-white">Upload Damage Photos (Optional)</p>
                    <p className="text-[11px] text-gray-400">Drag & drop or snap from your mobile camera</p>
                  </div>
                </div>
              )}

              {/* STEP 3: INSURANCE CONCIERGE */}
              {step === 3 && (
                <div className="space-y-4 animate-in fade-in-50">
                  <div className="flex items-center gap-2 text-white font-bold text-base">
                    <Shield className="w-5 h-5 text-brand-400" />
                    <span>Insurance Claim Advocacy</span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Insurance Carrier</label>
                    <select
                      value={formData.insuranceCarrier}
                      onChange={(e) => setFormData({ ...formData, insuranceCarrier: e.target.value })}
                      className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-3 py-2 text-white text-sm focus:border-brand-400 focus:outline-none"
                    >
                      {INSURANCE_PROVIDERS.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Current Claim Status</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {['Yes, Claim Open', 'Not Yet, Need Assistance', 'Paying Out of Pocket'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setFormData({ ...formData, claimFiled: opt as any })}
                          className={`p-2 rounded-lg text-xs font-medium border text-center transition-all ${
                            formData.claimFiled === opt
                              ? 'bg-brand-500/20 border-brand-400 text-white font-bold'
                              : 'bg-navy-950 border-navy-800 text-gray-300'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-navy-950 border border-brand-500/20 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white">Do you require a Rental Vehicle?</p>
                      <p className="text-[11px] text-gray-400">We coordinate directly with Enterprise & Hertz for your claim.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, needsRentalCar: !formData.needsRentalCar })}
                      className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                        formData.needsRentalCar ? 'bg-brand-500 text-white' : 'bg-navy-800 text-gray-400'
                      }`}
                    >
                      {formData.needsRentalCar ? 'Yes, Needed' : 'No'}
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: CONTACT & SCHEDULING */}
              {step === 4 && (
                <div className="space-y-4 animate-in fade-in-50">
                  <div className="flex items-center gap-2 text-white font-bold text-base">
                    <Calendar className="w-5 h-5 text-brand-400" />
                    <span>Inspection Preference & Contact</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {['Mobile Inspection (We come to you)', 'In-Shop Precision Scan (DFW Center)'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setFormData({ ...formData, serviceType: st as any })}
                        className={`p-2.5 rounded-lg text-xs font-medium border text-left transition-all ${
                          formData.serviceType === st
                            ? 'bg-brand-500/20 border-brand-400 text-white font-bold'
                            : 'bg-navy-950 border-navy-800 text-gray-300'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Smith"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-3 py-2 text-white text-sm focus:border-brand-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="(214) 555-0199"
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-3 py-2 text-white text-sm focus:border-brand-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-3 py-2 text-white text-sm focus:border-brand-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">DFW Zip Code *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 75024"
                        value={formData.zipCode}
                        onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                        className="w-full bg-navy-950 border border-brand-500/20 rounded-lg px-3 py-2 text-white text-sm focus:border-brand-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Wizard Navigation Footer */}
              <div className="mt-6 pt-4 border-t border-navy-800 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-4 py-2 rounded-lg border border-navy-700 text-gray-300 text-sm font-semibold hover:bg-navy-800 flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white text-sm font-bold shadow-lg shadow-brand-500/25 hover:from-brand-400 hover:to-brand-500 flex items-center gap-2 transition-all"
                >
                  <span>{step === 4 ? 'Submit Assessment Profile' : 'Next Step'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
