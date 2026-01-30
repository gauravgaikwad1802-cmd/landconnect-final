import Image from 'next/image';
import Link from 'next/link';

import { landListings } from '@/lib/data';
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
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function MarketplacePage() {
  const mapImage = PlaceHolderImages.find((p) => p.id === 'map-placeholder');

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
              <Switch id="verified-only" aria-label="Verified Only" />
            </div>
            <Separator />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                  Sort by: Best Match <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>Best Match</DropdownMenuItem>
                <DropdownMenuItem>Price: Low to High</DropdownMenuItem>
                <DropdownMenuItem>Price: High to Low</DropdownMenuItem>
                <DropdownMenuItem>Highest Sustainability</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>
        <div className="space-y-4">
          {landListings.map((listing) => (
            <Card key={listing.id}>
              <CardHeader className="p-0">
                <Image
                  src={listing.images[0].url}
                  alt={listing.title}
                  width={400}
                  height={250}
                  className="rounded-t-lg object-cover aspect-[16/10]"
                  data-ai-hint={listing.images[0].hint}
                />
              </CardHeader>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  {listing.isVerified ? (
                    <Badge variant="default" className="bg-green-600 hover:bg-green-700">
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
                <h3 className="font-semibold text-lg">{listing.title}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Icons.location className="h-3 w-3" />
                  {listing.location}
                </p>
                <p className="font-semibold text-xl mt-2">
                  ₹{listing.price.toLocaleString('en-IN')}
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button asChild size="sm" className="w-full">
                  <Link href={`/marketplace/${listing.id}`}>View Details</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      <div className="sticky top-16 h-[calc(100vh-8rem)] rounded-xl overflow-hidden shadow-md lg:col-span-2 xl:col-span-4">
        {mapImage && (
          <Image
            src={mapImage.imageUrl}
            alt="Map of land listings"
            fill
            className="object-cover"
            data-ai-hint={mapImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-4 right-4">
            <Button variant="secondary" className="shadow-lg">
                <MapPin className="mr-2 h-4 w-4" /> View on Map
            </Button>
        </div>
      </div>
    </div>
  );
}
