import type { LandListing } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const img = PlaceHolderImages.find((p) => p.id === id);
  return { id, url: img?.imageUrl ?? '', hint: img?.imageHint ?? '' };
};

const users = {
  user1: { id: 'user-1', name: 'Ravi Kumar', avatarUrl: getImage('user-avatar-1').url },
  user2: { id: 'user-2', name: 'Sunita Sharma', avatarUrl: getImage('user-avatar-2').url },
};

export const landListings: LandListing[] = [
  {
    id: 'LND001',
    title: 'Fertile Farmland in Punjab',
    location: 'Amritsar, Punjab',
    coordinates: { lat: 31.63398, lng: 74.872261 },
    price: 7500000,
    sizeAcres: 10,
    isVerified: true,
    owner: users.user1,
    images: [getImage('land-1')],
    description:
      'A prime agricultural plot with rich soil, perfect for wheat and rice cultivation. Comes with government verification and clear title.',
    purpose: 'Agriculture',
    soil: {
      fertilityScore: 88,
      ph: 7.2,
      nitrogen: 150,
      nutrients: { phosphorus: 60, potassium: 120 },
    },
    water: {
      availabilityIndex: 92,
      irrigationAccess: true,
      groundwaterLevel: 15,
      pollutionIndicator: 'Low',
    },
    sustainability: {
      index: 'Green',
      climateImpactRating: 1,
      floodRisk: 'Low',
      droughtRisk: 'Moderate',
    },
    verificationStatus: 'Approved',
  },
  {
    id: 'LND002',
    title: 'Industrial Plot near Mumbai',
    location: 'Bhiwandi, Maharashtra',
    coordinates: { lat: 19.2952, lng: 73.0656 },
    price: 25000000,
    sizeAcres: 5,
    isVerified: true,
    owner: users.user2,
    images: [getImage('land-3')],
    description:
      'Strategically located industrial land with easy access to major highways. Ideal for setting up a factory or warehouse.',
    purpose: 'Industry',
    soil: {
      fertilityScore: 45,
      ph: 6.8,
      nitrogen: 70,
      nutrients: { phosphorus: 30, potassium: 50 },
    },
    water: {
      availabilityIndex: 65,
      irrigationAccess: false,
      groundwaterLevel: 40,
      pollutionIndicator: 'Moderate',
    },
    sustainability: {
      index: 'Moderate',
      climateImpactRating: 3,
      floodRisk: 'Moderate',
      droughtRisk: 'Low',
    },
    verificationStatus: 'Approved',
  },
  {
    id: 'LND003',
    title: 'Residential Plot in Bangalore',
    location: 'Sarjapur, Bangalore',
    coordinates: { lat: 12.859, lng: 77.765 },
    price: 12000000,
    sizeAcres: 0.5,
    isVerified: false,
    owner: users.user1,
    images: [getImage('land-4')],
    description:
      'A beautiful plot in a rapidly developing residential area. Perfect for building your dream home. Verification pending.',
    purpose: 'Housing',
    soil: {
      fertilityScore: 60,
      ph: 6.5,
      nitrogen: 90,
      nutrients: { phosphorus: 45, potassium: 80 },
    },
    water: {
      availabilityIndex: 75,
      irrigationAccess: false,
      groundwaterLevel: 50,
      pollutionIndicator: 'Low',
    },
    sustainability: {
      index: 'Green',
      climateImpactRating: 2,
      floodRisk: 'Low',
      droughtRisk: 'Moderate',
    },
    verificationStatus: 'Pending',
  },
  {
    id: 'LND004',
    title: 'Organic Farm Land in Kerala',
    location: 'Munnar, Kerala',
    coordinates: { lat: 10.0889, lng: 77.0595 },
    price: 9000000,
    sizeAcres: 8,
    isVerified: true,
    owner: users.user2,
    images: [getImage('land-5')],
    description:
      'Lush green land in the hills of Munnar, ideal for tea, coffee, or spice plantations. High sustainability score.',
    purpose: 'Agriculture',
    soil: {
      fertilityScore: 95,
      ph: 6.2,
      nitrogen: 180,
      nutrients: { phosphorus: 75, potassium: 150 },
    },
    water: {
      availabilityIndex: 85,
      irrigationAccess: true,
      groundwaterLevel: 20,
      pollutionIndicator: 'Low',
    },
    sustainability: {
      index: 'Green',
      climateImpactRating: 1,
      floodRisk: 'Low',
      droughtRisk: 'Low',
    },
    verificationStatus: 'Approved',
  },
    {
    id: 'LND005',
    title: 'Coastal Property for Resort',
    location: 'Goa',
    coordinates: { lat: 15.34, lng: 73.99 },
    price: 50000000,
    sizeAcres: 3,
    isVerified: true,
    owner: users.user1,
    images: [getImage('land-6')],
    description: 'Prime coastal land with stunning sea views. Rejected due to environmental concerns.',
    purpose: 'Mixed-Use',
    soil: {
      fertilityScore: 50,
      ph: 7.8,
      nitrogen: 60,
      nutrients: { phosphorus: 25, potassium: 40 },
    },
    water: {
      availabilityIndex: 95,
      irrigationAccess: false,
      groundwaterLevel: 10,
      pollutionIndicator: 'High',
    },
    sustainability: {
      index: 'High Risk',
      climateImpactRating: 5,
      floodRisk: 'High',
      droughtRisk: 'Low',
    },
    verificationStatus: 'Rejected',
  },
];
