import { DocumentVerificationOutput } from '@/ai/flows/ai-document-verifier';

export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  email: string;
  rating?: number;
  reviewCount?: number;
  isVerifiedSeller?: boolean;
  responseTime?: string;
};

export type DocumentType = 
  | '7/12 Extract' 
  | '8A Extract' 
  | 'Property Card' 
  | 'Sale Deed' 
  | 'Mutation Certificate'
  | 'Encumbrance Certificate' 
  | 'Survey Map' 
  | 'Land Measurement Report'
  | 'Soil Health Card' 
  | 'Water Availability Report' 
  | 'Environmental Clearance'
  | 'NA Order' 
  | 'Gram Panchayat NOC';

export type LandDocument = {
  id: string;
  landId: string;
  name: string;
  url: string; 
  type: DocumentType;
  status: 'Pending' | 'Approved' | 'Rejected';
  fraudScore?: 'Low' | 'Medium' | 'High';
  uploadedAt: string;
  analysis?: DocumentVerificationOutput;
}

export type ClimateRisk = {
  flood: number;
  drought: number;
  heatStress: number;
  groundwater: 'Stable' | 'Depleting' | 'Critical';
};

export type LandListing = {
  id: string;
  title: string;
  state: string;
  district: string;
  village: string;
  price: number;
  area: number; // in acres
  soilPH: number;
  soilFertility: number; // score 0-100
  waterAvailability: 'High' | 'Moderate' | 'Low';
  sustainabilityScore: number; // score 0-100
  verified: boolean;
  verificationStatus: 'Pending' | 'Approved' | 'Rejected';
  purpose: 'Agriculture' | 'Housing' | 'Industry' | 'Commercial' | 'Mixed-Use';
  owner: User;
  lat: number;
  lng: number;
  documents?: LandDocument[];
  climateRisk?: ClimateRisk;
};

export type Offer = {
    id: string;
    landId: string;
    buyerId: string;
    ownerId: string;
    amount: number;
    message?: string;
    status: 'Pending' | 'Accepted' | 'Rejected' | 'Countered';
    createdAt: string; 
    counterOfferAmount?: number;
};
  
export type SiteVisit = {
    id: string;
    landId: string;
    buyerId: string;
    ownerId: string;
    visitDate: string;
    status: 'Pending' | 'Approved' | 'Declined';
    createdAt: string;
};

export type DocumentRequest = {
    id: string;
    landId: string;
    buyerId: string;
    ownerId: string;
    status: 'Pending' | 'Approved' | 'Declined';
    createdAt: string;
}

export type Notification = {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'Offer' | 'Visit' | 'System' | 'Verification';
  read: boolean;
  createdAt: string;
};

export type NavItem = {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label?: string;
};
