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
import { ChevronDown, ListFilter, MapPin, ShieldCheck } from 'lucide-react';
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
        break;
    }

    return listings;
  }, [sortOption, showVerifiedOnly]);

  return (
    <div className="grid flex-1 items-start gap-4 lg:grid-cols-3 xl:grid-cols-5">
      <div className="grid auto-rows-max items-start gap-4 lg:col-span-1 xl:col-span-1">
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Discovery Filters</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="flex items-center justify-between p-3 rounded-lg border bg-background shadow-sm transition-all hover:border-primary/50">
              <Label htmlFor="verified-only" className="flex flex-col gap-1 cursor-pointer">
                <span className="flex items-center gap-1 font-bold text-primary">
                  <ShieldCheck className="h-4 w-4" />
                  Verified Only
                </span>
                <span className="font-normal leading-snug text-muted-foreground text-[10px]">
                  Government approved records only.
                </span>
              </Label>
              <Switch
                id="verified-only"
                aria-label="Verified Only"
                checked={showVerifiedOnly}
                onCheckedChange={setShowVerifiedOnly}
                className="data-[state=checked]:bg-primary"
              />
            </div>
            <Separator />
            <div className="space-y-2">
              <Label className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Order By</Label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between">
                    {sortOption} <ChevronDown className="h-4 w-4 opacity-50" />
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
            </div>
          </CardContent>
        </Card>
        <ScrollArea className="h-[calc(100vh-20rem)]">
          <div className="space-y-4 pr-4">
            <p className="text-[10px] text-muted-foreground px-1">Showing {filteredAndSortedListings.length} listings</p>
            {filteredAndSortedListings.map((listing) => (
              <Card
                key={listing.id}
                onMouseEnter={() => setHoveredListingId(listing.id)}
                onMouseLeave={() => setHoveredListingId(null)}
                className="group transition-all hover:border-primary/50 hover:shadow-md"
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
                      <Badge variant="secondary" className="opacity-70">
                        <Icons.unverified className="mr-1 h-3 w-3" />
                        Unverified
                      </Badge>
                    )}
                    <Badge variant="outline">{listing.purpose}</Badge>
                  </div>
                  <h3 className="font-bold text-md leading-tight group-hover:text-primary transition-colors">
                    <Link href={`/marketplace/${listing.id}`}>{listing.title}</Link>
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Icons.location className="h-3 w-3" />
                      {`${listing.village}, ${listing.district}`}
                    </p>
                    <p className="font-bold text-md text-primary">
                      ₹{(listing.price / 100000).toFixed(1)}L
                    </p>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button asChild size="sm" variant="ghost" className="w-full text-[10px] h-8 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Link href={`/marketplace/${listing.id}`}>
                      View Full Details
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="sticky top-16 h-[calc(100vh-8rem)] rounded-xl overflow-hidden shadow-inner border lg:col-span-2 xl:col-span-4">
        <MapDisplay
          listings={filteredAndSortedListings}
          hoveredListingId={hoveredListingId}
        />
      </div>
    </div>
  );
}
