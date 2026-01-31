'use client';
import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';

import { landListings } from '@/lib/data';
import type { LandListing } from '@/lib/types';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { ScrollArea } from '@/components/ui/scroll-area';

const MapDisplay = dynamic(() => import('@/components/map-display'), {
  ssr: false,
  loading: () => <div className="bg-muted w-full h-full animate-pulse" />,
});

export default function VerifiedLandsPage() {
  const [hoveredListingId, setHoveredListingId] = useState<string | null>(null);

  const verifiedListings = useMemo(() => {
    return landListings.filter((listing) => listing.verified);
  }, []);

  return (
    <div className="grid flex-1 items-start gap-4 lg:grid-cols-3 xl:grid-cols-5">
      <div className="grid auto-rows-max items-start gap-4 lg:col-span-1 xl:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Government Verified</CardTitle>
            <p className="text-muted-foreground text-sm">
                Showing {verifiedListings.length} listings that have been approved and verified by our administrators.
            </p>
          </CardHeader>
        </Card>
        <ScrollArea className="h-[calc(100vh-16rem)]">
          <div className="space-y-4 pr-4">
            {verifiedListings.map((listing) => (
              <Card
                key={listing.id}
                onMouseEnter={() => setHoveredListingId(listing.id)}
                onMouseLeave={() => setHoveredListingId(null)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge
                      variant="default"
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Icons.verified className="mr-1 h-3 w-3" />
                      Verified
                    </Badge>
                    <Badge variant="outline">{listing.purpose}</Badge>
                  </div>
                  <h3 className="font-semibold text-lg hover:text-primary transition-colors">
                    <Link href={`/marketplace/${listing.id}`}>{listing.title}</Link>
                  </h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Icons.location className="h-3 w-3" />
                    {`${listing.village}, ${listing.district}`}
                  </p>
                  <p className="font-semibold text-xl mt-2">
                    ₹{listing.price.toLocaleString('en-IN')}
                  </p>
                   <div className="mt-2 text-xs text-muted-foreground flex justify-between">
                      <span>Soil: {listing.soilFertility}/100</span>
                       <span>Sust. Score: {listing.sustainabilityScore}/100</span>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button asChild size="sm" className="w-full">
                    <Link href={`/marketplace/${listing.id}`}>
                      View Details
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="sticky top-16 h-[calc(100vh-8rem)] rounded-xl overflow-hidden shadow-md lg:col-span-2 xl:col-span-4">
        <MapDisplay
          listings={verifiedListings}
          hoveredListingId={hoveredListingId}
        />
      </div>
    </div>
  );
}
