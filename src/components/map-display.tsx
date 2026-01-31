'use client';

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import type { LandListing } from '@/lib/types';
import { renderToStaticMarkup } from 'react-dom/server';
import { Badge } from './ui/badge';
import { Icons } from './icons';

type MapDisplayProps = {
  listings: LandListing[];
  hoveredListingId?: string | null;
  center?: [number, number];
  zoom?: number;
};

// Explicitly set default icon paths to fix build issues with Next.js
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/leaflet/marker-icon-2x.png',
  iconUrl: '/leaflet/marker-icon.png',
  shadowUrl: '/leaflet/marker-shadow.png',
});


const getPinIcon = (isVerified: boolean, isHovered: boolean) => {
  const hoverClass = isHovered ? 'animate-pulse' : '';
  const iconMarkup = renderToStaticMarkup(
    <div className={`relative ${hoverClass}`}>
      <Icons.location className={`w-8 h-8 ${isVerified ? 'text-primary' : 'text-gray-500'}`} />
      {isVerified && <Icons.verified className="absolute top-0 right-0 w-4 h-4 text-green-600 bg-white rounded-full" />}
    </div>
  );

  return L.divIcon({
    html: iconMarkup,
    className: 'bg-transparent border-none',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};


export default function MapDisplay({
  listings,
  hoveredListingId,
  center = [20.5937, 78.9629], // Default center of India
  zoom = 5,
}: MapDisplayProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markerLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (mapContainerRef.current && !mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current).setView(center, zoom);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(mapRef.current);
      
      markerLayerRef.current = L.layerGroup().addTo(mapRef.current);
    }
  }, [center, zoom]);


  useEffect(() => {
    const markerLayer = markerLayerRef.current;
    if (!markerLayer || !mapRef.current) return;

    // Clear existing markers
    markerLayer.clearLayers();

    // Add new markers
    const markerInstances: L.Marker[] = [];
    listings.forEach((listing) => {
      const isHovered = listing.id === hoveredListingId;
      const marker = L.marker([listing.lat, listing.lng], {
        icon: getPinIcon(listing.verified, isHovered),
      })
        .bindPopup(
          `<b>${listing.title}</b><br>₹${listing.price.toLocaleString('en-IN')}`
        );

      if (isHovered) {
          marker.openPopup();
      }

      markerInstances.push(marker);
    });
    
    markerInstances.forEach(marker => markerLayer.addLayer(marker));
    
    // Auto-fit map to markers if there are any listings
    if (markerInstances.length > 0) {
      const featureGroup = L.featureGroup(markerInstances);
      mapRef.current.fitBounds(featureGroup.getBounds(), { padding: [50, 50], maxZoom: 15 });
    }

  }, [listings, hoveredListingId]);


  return <div ref={mapContainerRef} className="w-full h-full" />;
}
