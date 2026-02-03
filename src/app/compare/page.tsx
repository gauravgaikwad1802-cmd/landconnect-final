"use client";

import React, { useMemo } from "react";
import { useSearchParams } from "next/navigation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { landListings } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { Icons } from "@/components/icons";

export default function CompareClient() {
  const searchParams = useSearchParams();
  const idsParam = searchParams.get("ids");

  // Parse IDs
  const compareIds = useMemo(() => {
    if (idsParam) return idsParam.split(",").filter(Boolean);
    return ["LND001", "LND002", "LND004"];
  }, [idsParam]);

  const listingsToCompare = useMemo(() => {
    return compareIds
      .map((id) => landListings.find((l) => l.id === id))
      .filter(Boolean);
  }, [compareIds]);

  const features = [
    {
      label: "Price",
      key: "price",
      format: (v: number) => `₹${v.toLocaleString("en-IN")}`,
    },
    { label: "Size (Acres)", key: "area" },
    { label: "Purpose", key: "purpose" },

    {
      label: "Verified Listing",
      key: "verified",
      format: (v: boolean) =>
        v ? (
          <Check className="text-green-600 h-4 w-4 mx-auto" />
        ) : (
          <X className="text-red-600 h-4 w-4 mx-auto" />
        ),
    },

    {
      label: "Soil Fertility",
      key: "soilFertility",
      group: "Soil Profile",
      format: (v: number) => `${v}/100`,
    },
    { label: "Soil pH", key: "soilPH" },

    {
      label: "Water Availability",
      key: "waterAvailability",
      group: "Water & Environment",
    },

    {
      label: "Sustainability Score",
      key: "sustainabilityScore",
      group: "Sustainability",
      format: (v: number) => `${v}/100`,
    },
  ];

  const getNestedValue = (obj: any, path: string) => {
    if (!obj) return "N/A";
    return path.split(".").reduce((o, k) => (o || {})[k], obj);
  };

  if (listingsToCompare.length === 0) {
    return (
      <div className="container mx-auto p-12 text-center">
        <h2 className="text-2xl font-bold mb-4">
          No properties selected for comparison
        </h2>
        <Button asChild>
          <Link href="/marketplace">Back to Marketplace</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Compare Land Listings</CardTitle>
          <CardDescription>
            View a side-by-side comparison of metrics and data points.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <Table className="min-w-full border">
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="w-[200px] sticky left-0 bg-background z-10 border-r">
                    Feature
                  </TableHead>

                  {listingsToCompare.map((listing) => (
                    <TableHead
                      key={listing.id}
                      className="min-w-[250px] text-center p-4"
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-full h-24 bg-muted rounded-lg mb-2 flex items-center justify-center">
                          <Icons.logo className="h-8 w-8 text-muted-foreground opacity-50" />
                        </div>

                        <p className="font-bold text-sm line-clamp-2">
                          {listing.title}
                        </p>

                        <p className="text-[10px] text-muted-foreground uppercase">
                          {listing.district}, {listing.state}
                        </p>
                      </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>

              <TableBody>
                {features.map((feature, index) => {
                  const isNewGroup =
                    feature.group &&
                    (index === 0 ||
                      features[index - 1].group !== feature.group);

                  return (
                    <React.Fragment key={`${feature.key}-${index}`}>
                      {isNewGroup && (
                        <TableRow>
                          <TableCell
                            colSpan={listingsToCompare.length + 1}
                            className="font-bold text-primary bg-primary/5 py-2"
                          >
                            {feature.group}
                          </TableCell>
                        </TableRow>
                      )}

                      <TableRow>
                        <TableCell className="font-medium sticky left-0 bg-background border-r">
                          {feature.label}
                        </TableCell>

                        {listingsToCompare.map((listing) => {
                          const value = getNestedValue(listing, feature.key);

                          return (
                            <TableCell
                              key={`${listing.id}-${feature.key}`}
                              className="text-center border-l"
                            >
                              {feature.format
                                ? feature.format(value)
                                : value}
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    </React.Fragment>
                  );
                })}

                {/* Actions */}
                <TableRow className="bg-muted/10">
                  <TableCell></TableCell>

                  {listingsToCompare.map((listing) => (
                    <TableCell
                      key={`actions-${listing.id}`}
                      className="text-center p-4"
                    >
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/marketplace/${listing.id}`}>
                          Details
                        </Link>
                      </Button>
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 flex justify-end">
        <Button variant="ghost" asChild>
          <Link href="/marketplace">Add more to compare</Link>
        </Button>
      </div>
    </div>
  );
}


