export type User = {
  id: string;
  name: string;
  avatarUrl: string;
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
};

export type NavItem = {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label?: string;
};
