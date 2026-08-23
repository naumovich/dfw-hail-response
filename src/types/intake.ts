export interface IntakeFormData {
  // Step 1: Vehicle Info
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  vinOrPlate?: string;

  // Step 2: Damage Severity & Panels
  affectedPanels: string[];
  damageSeverity: 'Light (Minor dings)' | 'Moderate (Noticeable dents)' | 'Severe (Heavy dents / cracked paint)';
  glassDamage: boolean;
  paintCracked: boolean;
  photos: File[];

  // Step 3: Insurance Concierge
  insuranceCarrier: string;
  claimFiled: 'Yes, Claim Open' | 'Not Yet, Need Assistance' | 'Paying Out of Pocket / Fleet';
  claimNumber?: string;
  needsRentalCar: boolean;

  // Step 4: Contact & Scheduling
  fullName: string;
  phoneNumber: string;
  email: string;
  zipCode: string;
  serviceType: 'Mobile Inspection (We come to you)' | 'In-Shop Precision Scan (DFW Center)';
  preferredDate?: string;
  notes?: string;
}

export interface ServiceCity {
  name: string;
  county: string;
  popularZips: string[];
  mobileDispatch: boolean;
  avgResponseTime: string;
}
