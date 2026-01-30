export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type SoilData = {
  fertilityScore: number;
  ph: number;
  nitrogen: number;
  nutrients: {
    phosphorus: number;
    potassium: number;
  };
};

export type WaterData = {
  availabilityIndex: number;
  irrigationAccess: boolean;
  groundwaterLevel: number; // in meters
  pollutionIndicator: 'Low' | 'Moderate' | 'High';
};

export type SustainabilityData = {
  index: 'Green' | 'Moderate' | 'High Risk';
  climateImpactRating: number; // 1-5
  floodRisk: 'Low' | 'Moderate' | 'High';
  droughtRisk: 'Low' | 'Moderate' | 'High';
};

export type LandListing = {
  id: string;
  title: string;
  location: string;
  coordinates: { lat: number; lng: number };
  price: number;
  sizeAcres: number;
  isVerified: boolean;
  owner: User;
  images: { id: string; url: string; hint: string }[];
  description: string;
  purpose: 'Agriculture' | 'Housing' | 'Industry' | 'Mixed-Use';
  soil: SoilData;
  water: WaterData;
  sustainability: SustainabilityData;
  verificationStatus: 'Pending' | 'Approved' | 'Rejected';
};

export type NavItem = {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label?: string;
};
