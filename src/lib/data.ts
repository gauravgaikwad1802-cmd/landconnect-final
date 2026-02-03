import type { LandListing, User, Offer, SiteVisit, DocumentRequest, LandDocument, Notification } from './types';

const owners: User[] = [
  {
    id: 'user-1',
    name: 'Ravi Kumar',
    avatarUrl: 'https://picsum.photos/seed/u1/100/100',
    email: 'ravi.kumar@landconnect.dev',
    rating: 4.8,
    reviewCount: 24,
    isVerifiedSeller: true,
    responseTime: '< 2 hours'
  },
  {
    id: 'user-2',
    name: 'Priya Sharma',
    avatarUrl: 'https://picsum.photos/seed/u2/100/100',
    email: 'priya.sharma@landconnect.dev',
    rating: 4.5,
    reviewCount: 15,
    isVerifiedSeller: true,
    responseTime: '< 4 hours'
  },
  {
    id: 'user-3',
    name: 'Amit Singh',
    avatarUrl: 'https://picsum.photos/seed/u3/100/100',
    email: 'amit.singh@landconnect.dev',
    rating: 4.2,
    reviewCount: 8,
    isVerifiedSeller: false,
    responseTime: '< 24 hours'
  },
  {
    id: 'user-4',
    name: 'Sunita Devi',
    avatarUrl: 'https://picsum.photos/seed/u4/100/100',
    email: 'sunita.devi@landconnect.dev',
    rating: 4.9,
    reviewCount: 42,
    isVerifiedSeller: true,
    responseTime: '< 1 hour'
  },
];

export const currentUser: User = {
    id: 'user-buyer-1',
    name: 'Ananya Desai',
    email: 'ananya.desai@example.com',
    avatarUrl: 'https://picsum.photos/seed/u5/100/100',
};

export const landDocuments: LandDocument[] = [
    { 
      id: 'doc1', 
      landId: 'LND001', 
      name: '7_12_Extract_Nashik.pdf', 
      url: '#', 
      type: '7/12 Extract', 
      status: 'Approved', 
      uploadedAt: new Date().toISOString() 
    },
    { 
      id: 'doc2', 
      landId: 'LND001', 
      name: '8A_Extract_Nashik.pdf', 
      url: '#', 
      type: '8A Extract', 
      status: 'Approved', 
      uploadedAt: new Date().toISOString() 
    },
    { 
      id: 'doc3', 
      landId: 'LND001', 
      name: 'Sale_Deed_Final.pdf', 
      url: '#', 
      type: 'Sale Deed', 
      status: 'Approved', 
      uploadedAt: new Date().toISOString() 
    },
];

export const landListings: LandListing[] = [
  {
    id: 'LND001',
    title: 'Verified Farmland near Nashik Vineyards',
    state: 'Maharashtra',
    district: 'Nashik',
    village: 'Dindori',
    price: 4500000,
    area: 12,
    soilPH: 6.7,
    soilFertility: 88,
    waterAvailability: 'High',
    sustainabilityScore: 92,
    verified: true,
    purpose: 'Agriculture',
    owner: owners[0],
    lat: 20.19,
    lng: 73.83,
    verificationStatus: 'Approved',
    documents: landDocuments.filter(d => d.landId === 'LND001'),
    climateRisk: { flood: 15, drought: 10, heatStress: 25, groundwater: 'Stable' }
  },
  {
    id: 'LND002',
    title: 'Industrial Plot near Pune IT Hub',
    state: 'Maharashtra',
    district: 'Pune',
    village: 'Hinjewadi',
    price: 32000000,
    area: 5,
    soilPH: 7.1,
    soilFertility: 55,
    waterAvailability: 'Moderate',
    sustainabilityScore: 60,
    verified: false,
    purpose: 'Industry',
    owner: owners[1],
    lat: 18.59,
    lng: 73.73,
    verificationStatus: 'Pending',
    documents: [
      { id: 'doc4', landId: 'LND002', name: 'Title_Deed_Hinjewadi.pdf', url: '#', type: 'Sale Deed', status: 'Pending', uploadedAt: new Date().toISOString() }
    ],
    climateRisk: { flood: 5, drought: 20, heatStress: 40, groundwater: 'Depleting' }
  },
  {
    id: 'LND003',
    title: 'Orange Orchid in Nagpur',
    state: 'Maharashtra',
    district: 'Nagpur',
    village: 'Kalmeshwar',
    price: 8000000,
    area: 20,
    soilPH: 6.5,
    soilFertility: 91,
    waterAvailability: 'High',
    sustainabilityScore: 85,
    verified: true,
    purpose: 'Agriculture',
    owner: owners[2],
    lat: 21.23,
    lng: 78.9,
    verificationStatus: 'Approved',
    climateRisk: { flood: 10, drought: 35, heatStress: 45, groundwater: 'Depleting' }
  },
  // Adding more batches to reach requested data density
  ...Array.from({ length: 40 }).map((_, i) => {
    const districts = ['Pune', 'Nashik', 'Ahmednagar', 'Satara', 'Kolhapur', 'Nagpur', 'Solapur', 'Thane', 'Aurangabad', 'Jalgaon', 'Sangli', 'Ratnagiri', 'Latur', 'Beed'];
    const purposes = ['Agriculture', 'Housing', 'Industry', 'Commercial'];
    const dist = districts[i % districts.length];
    const isVerified = (i % 10) < 4; 
    return {
      id: `LND-MH-BATCH-${i}`,
      title: `${isVerified ? 'Verified ' : ''}${purposes[i % purposes.length]} Land in ${dist}`,
      village: `Village-${i + 100}`,
      district: dist,
      state: 'Maharashtra',
      price: Math.floor(Math.random() * 48500000) + 1500000,
      area: Math.floor(Math.random() * 49) + 1,
      soilPH: Number((Math.random() * 3 + 5.5).toFixed(1)),
      soilFertility: Math.floor(Math.random() * 60) + 40,
      waterAvailability: ['Low', 'Moderate', 'High'][i % 3] as any,
      sustainabilityScore: Math.floor(Math.random() * 50) + 50,
      verified: isVerified,
      purpose: purposes[i % purposes.length] as any,
      owner: owners[i % owners.length],
      lat: 16 + Math.random() * 4,
      lng: 73 + Math.random() * 5,
      verificationStatus: isVerified ? 'Approved' : 'Pending',
      climateRisk: { 
        flood: Math.floor(Math.random() * 40), 
        drought: Math.floor(Math.random() * 60), 
        heatStress: Math.floor(Math.random() * 50), 
        groundwater: ['Stable', 'Depleting', 'Critical'][Math.floor(Math.random() * 3)] as any
      }
    };
  })
];

export const offers: Offer[] = [
    {
        id: 'offer-1',
        landId: 'LND001',
        buyerId: currentUser.id,
        ownerId: 'user-1',
        amount: 4200000,
        message: 'I am very interested in this property. Please consider my offer.',
        status: 'Pending',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
];

export const siteVisits: SiteVisit[] = [
    {
        id: 'visit-1',
        landId: 'LND001',
        buyerId: currentUser.id,
        ownerId: 'user-1',
        visitDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'Approved',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    }
];

export const documentRequests: DocumentRequest[] = [
    {
        id: 'docreq-1',
        landId: 'LND001',
        buyerId: currentUser.id,
        ownerId: 'user-1',
        status: 'Approved',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    }
];

export const notifications: Notification[] = [
  {
    id: 'notif-1',
    userId: currentUser.id,
    title: 'Offer Accepted',
    message: 'Your offer for Farmland near Nashik was accepted by Ravi Kumar.',
    type: 'Offer',
    read: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'notif-2',
    userId: currentUser.id,
    title: 'Site Visit Confirmed',
    message: 'Your site visit for Nagpur Orange Orchid is confirmed for tomorrow.',
    type: 'Visit',
    read: true,
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];
