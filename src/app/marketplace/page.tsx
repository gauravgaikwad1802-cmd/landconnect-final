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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, ListFilter, MapPin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';

const MapDisplay = dynamic(() => import('@/components/map-display'), {
  ssr: false,
  loading: () => <div className="bg-muted w-full h-full animate-pulse" />,
});

type SortOption =
  | 'Best Match'
  | 'Price: Low to High'
  | 'Price: High to Low'
  | 'Highest Sustainability'
  | 'Best Soil Fertility';

export default function MarketplacePage() {
  const [sortOption, setSortOption] = useState<SortOption>('Best Match');
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
  const [hoveredListingId, setHoveredListingId] = useState<string | null>(null);

  const filteredAndSortedListings = useMemo(() => {
    let listings = [...landListings];

    if (showVerifiedOnly) {
      listings = listings.filter((listing) => listing.verified);
    }

    switch (sortOption) {
      case 'Price: Low to High':
        listings.sort((a, b) => a.price - b.price);
        break;
      case 'Price: High to Low':
        listings.sort((a, b) => b.price - a.price);
        break;
      case 'Highest Sustainability':
        listings.sort((a, b) => b.sustainabilityScore - a.sustainabilityScore);
        break;
      case 'Best Soil Fertility':
        listings.sort((a, b) => b.soilFertility - a.soilFertility);
        break;
      default:
        // 'Best Match' or default case
        break;
    }

    return listings;
  }, [sortOption, showVerifiedOnly]);

  return (
    <div className="grid flex-1 items-start gap-4 lg:grid-cols-3 xl:grid-cols-5">
      <div className="grid auto-rows-max items-start gap-4 lg:col-span-1 xl:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="verified-only" className="flex flex-col gap-1">
                <span>Verified Only</span>
                <span className="font-normal leading-snug text-muted-foreground">
                  Show only government-verified listings.
                </span>
              </Label>
              <Switch
                id="verified-only"
                aria-label="Verified Only"
                checked={showVerifiedOnly}
                onCheckedChange={setShowVerifiedOnly}
              />
            </div>
            <Separator />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                  Sort by: {sortOption} <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {(
                  [
                    'Best Match',
                    'Price: Low to High',
                    'Price: High to Low',
                    'Highest Sustainability',
                    'Best Soil Fertility',
                  ] as SortOption[]
                ).map((option) => (
                  <DropdownMenuItem
                    key={option}
                    onClick={() => setSortOption(option)}
                  >
                    {option}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>
        <ScrollArea className="h-[calc(100vh-16rem)]">
          <div className="space-y-4 pr-4">
            {filteredAndSortedListings.map((listing) => (
              <Card
                key={listing.id}
                onMouseEnter={() => setHoveredListingId(listing.id)}
                onMouseLeave={() => setHoveredListingId(null)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {listing.verified ? (
                      <Badge
                        variant="default"
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Icons.verified className="mr-1 h-3 w-3" />
                        Verified
                      </Badge>
                    ) : (
                      <Badge variant="secondary">
                        <Icons.unverified className="mr-1 h-3 w-3" />
                        Unverified
                      </Badge>
                    )}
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
          listings={filteredAndSortedListings}
          hoveredListingId={hoveredListingId}
        />
      </div>
    </div>
  );
}
