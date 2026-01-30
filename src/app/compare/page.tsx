import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { landListings } from '@/lib/data';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Check, X } from 'lucide-react';

export default function ComparePage() {
  const listingsToCompare = [
    landListings.find(l => l.id === 'LND001'),
    landListings.find(l => l.id === 'LND002'),
    landListings.find(l => l.id === 'LND004'),
  ].filter(Boolean); // Filter out any undefined if IDs don't match

  const getStatusVariant = (status: 'Green' | 'Moderate' | 'High Risk') => {
    switch (status) {
      case 'Green':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'High Risk':
        return 'bg-red-100 text-red-800 border-red-300';
    }
  };

  const features = [
    { label: 'Price', key: 'price', format: (v: number) => `₹${v.toLocaleString('en-IN')}` },
    { label: 'Size (Acres)', key: 'sizeAcres' },
    { label: 'Purpose', key: 'purpose' },
    { label: 'Verified Listing', key: 'isVerified', format: (v: boolean) => v ? <Check className="text-green-600" /> : <X className="text-red-600" /> },
    { label: 'Soil Fertility', key: 'soil.fertilityScore', group: 'Soil Profile' },
    { label: 'Soil pH', key: 'soil.ph' },
    { label: 'Water Availability', key: 'water.availabilityIndex', format: (v: number) => `${v}%`, group: 'Water & Environment' },
    { label: 'Pollution Indicator', key: 'water.pollutionIndicator' },
    { label: 'Sustainability Index', key: 'sustainability.index', group: 'Sustainability', format: (v: 'Green' | 'Moderate' | 'High Risk') => <Badge className={getStatusVariant(v)}>{v}</Badge> },
    { label: 'Climate Impact (1-5)', key: 'sustainability.climateImpactRating' },
    { label: 'Flood Risk', key: 'sustainability.floodRisk' },
    { label: 'Drought Risk', key: 'sustainability.droughtRisk' },
  ];

  const getNestedValue = (obj: any, path: string) => path.split('.').reduce((o, k) => (o || {})[k], obj);

  return (
    <div className="container mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Compare Land Listings</CardTitle>
          <CardDescription>
            View a side-by-side comparison of your selected properties.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table className="min-w-full">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px] sticky left-0 bg-background z-10">Feature</TableHead>
                  {listingsToCompare.map(listing => (
                    listing && (
                        <TableHead key={listing.id} className="w-[300px]">
                            <div className="flex flex-col items-center text-center">
                                <Image src={listing.images[0].url} alt={listing.title} width={200} height={125} className="rounded-lg object-cover mb-2" data-ai-hint={listing.images[0].hint}/>
                                <p className="font-bold text-foreground">{listing.title}</p>
                                <p className="text-xs text-muted-foreground">{listing.location}</p>
                            </div>
                        </TableHead>
                    )
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {features.map((feature, index) => {
                  let isNewGroup = feature.group && (index === 0 || features[index - 1].group !== feature.group);
                  return (
                    <>
                      {isNewGroup && (
                        <TableRow>
                          <TableCell colSpan={listingsToCompare.length + 1} className="font-bold text-primary bg-muted/50 sticky left-0 z-10">
                            {feature.group}
                          </TableCell>
                        </TableRow>
                      )}
                      <TableRow key={feature.key}>
                        <TableCell className="font-medium sticky left-0 bg-background z-10">{feature.label}</TableCell>
                        {listingsToCompare.map(listing => {
                          if (!listing) return <TableCell key={Math.random()}></TableCell>;
                          const value = getNestedValue(listing, feature.key);
                          return (
                            <TableCell key={listing.id} className="text-center">
                              {feature.format ? feature.format(value) : value}
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    </>
                  )
                })}
                 <TableRow>
                    <TableCell className="font-medium sticky left-0 bg-background z-10"></TableCell>
                     {listingsToCompare.map(listing => (
                        listing && (
                            <TableCell key={listing.id} className="text-center">
                               <Button asChild>
                                  <Link href={`/marketplace/${listing.id}`}>View Details</Link>
                               </Button>
                            </TableCell>
                        )
                    ))}
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
