import React from 'react';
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
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Check, X } from 'lucide-react';
import { Icons } from '@/components/icons';

export default function ComparePage() {
  const listingsToCompare = [
    landListings.find(l => l.id === 'LND001'),
    landListings.find(l => l.id === 'LND002'),
    landListings.find(l => l.id === 'LND004'),
  ].filter(Boolean); // Filter out any undefined if IDs don't match

  const features = [
    { label: 'Price', key: 'price', format: (v: number) => `₹${v.toLocaleString('en-IN')}` },
    { label: 'Size (Acres)', key: 'area' },
    { label: 'Purpose', key: 'purpose' },
    { label: 'Verified Listing', key: 'verified', format: (v: boolean) => v ? <Check className="text-green-600" /> : <X className="text-red-600" /> },
    { label: 'Soil Fertility', key: 'soilFertility', group: 'Soil Profile' },
    { label: 'Soil pH', key: 'soilPH' },
    { label: 'Water Availability', key: 'waterAvailability', group: 'Water & Environment' },
    { label: 'Sustainability Score', key: 'sustainabilityScore', group: 'Sustainability' },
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
                                <div className="w-[200px] h-[125px] bg-muted rounded-lg mb-2 flex items-center justify-center"><Icons.logo className="h-12 w-12 text-muted-foreground"/></div>
                                <p className="font-bold text-foreground">{listing.title}</p>
                                <p className="text-xs text-muted-foreground">{`${listing.village}, ${listing.district}`}</p>
                            </div>
                        </TableHead>
                    )
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {features.map((feature, index) => {
                  const isNewGroup = feature.group && (index === 0 || features[index - 1].group !== feature.group);
                  return (
                    <React.Fragment key={feature.key}>
                      {isNewGroup && (
                        <TableRow>
                          <TableCell colSpan={listingsToCompare.length + 1} className="font-bold text-primary bg-muted/50 sticky left-0 z-10">
                            {feature.group}
                          </TableCell>
                        </TableRow>
                      )}
                      <TableRow>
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
                    </React.Fragment>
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
