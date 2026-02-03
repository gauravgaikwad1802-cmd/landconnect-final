import type { LandListing, User, Offer, SiteVisit, DocumentRequest, LandDocument } from './types';

const owners: User[] = [
  {
    id: 'user-1',
    name: 'Ravi Kumar',
    avatarUrl: 'https://picsum.photos/seed/u1/100/100',
    email: 'ravi.kumar@landconnect.dev'
  },
  {
    id: 'user-2',
    name: 'Priya Sharma',
    avatarUrl: 'https://picsum.photos/seed/u2/100/100',
    email: 'priya.sharma@landconnect.dev'
  },
  {
    id: 'user-3',
    name: 'Amit Singh',
    avatarUrl: 'https://picsum.photos/seed/u3/100/100',
    email: 'amit.singh@landconnect.dev'
  },
  {
    id: 'user-4',
    name: 'Sunita Devi',
    avatarUrl: 'https://picsum.photos/seed/u4/100/100',
    email: 'sunita.devi@landconnect.dev'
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
    verified: false,
    purpose: 'Agriculture',
    owner: owners[2],
    lat: 21.23,
    lng: 78.9,
    verificationStatus: 'Pending',
    documents: [
       { id: 'doc5', landId: 'LND003', name: 'Satbara_Nagpur.pdf', url: '#', type: '7/12 Extract', status: 'Pending', uploadedAt: new Date().toISOString() }
    ]
  },
  {
    id: 'LND004',
    title: 'Commercial Land near Ahmedabad GIFT City',
    state: 'Gujarat',
    district: 'Gandhinagar',
    village: 'Shahpur',
    price: 55000000,
    area: 2,
    soilPH: 7.5,
    soilFertility: 40,
    waterAvailability: 'Moderate',
    sustainabilityScore: 50,
    verified: false,
    purpose: 'Commercial',
    owner: owners[3],
    lat: 23.18,
    lng: 72.63,
    verificationStatus: 'Pending',
  },
  {
    id: 'LND005',
    title: 'Textile Industrial Plot in Surat',
    state: 'Gujarat',
    district: 'Surat',
    village: 'Palsana',
    price: 18000000,
    area: 7,
    soilPH: 7.2,
    soilFertility: 48,
    waterAvailability: 'Moderate',
    sustainabilityScore: 58,
    verified: false,
    purpose: 'Industry',
    owner: owners[0],
    lat: 21.08,
    lng: 73.01,
    verificationStatus: 'Pending',
  }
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
