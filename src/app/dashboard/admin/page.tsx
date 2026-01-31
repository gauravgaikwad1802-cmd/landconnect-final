'use client'; // This needs to be a client component now

import { useState } from 'react'; // import useState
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
import { Button } from '@/components/ui/button';
import { landListings as initialLandListings } from '@/lib/data';
import { CheckCircle, FileText, XCircle } from 'lucide-react';
import Link from 'next/link';
import { ReviewDocumentModal } from './_components/review-document-modal'; // Import modal
import { LandListing } from '@/lib/types'; // Import type
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';


export default function AdminPortalPage() {
  const [listings, setListings] = useState<LandListing[]>(initialLandListings);
  const [selectedListing, setSelectedListing] = useState<LandListing | null>(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const { toast } = useToast();

  const handleReviewClick = (listing: LandListing) => {
    if (!listing.documentAnalysis) {
        toast({
            variant: 'destructive',
            title: 'No Document Found',
            description: 'The owner has not uploaded a verification document for this listing yet.'
        });
        return;
    }
    setSelectedListing(listing);
    setModalOpen(true);
  };
  
  const handleApprove = (listingId: string) => {
    setListings(prev => prev.map(l => l.id === listingId ? {...l, verificationStatus: 'Approved', verified: true } : l));
     toast({
        title: 'Listing Approved',
        description: `Listing ${listingId} has been marked as verified.`
    });
  };

  const handleReject = (listingId: string) => {
    setListings(prev => prev.map(l => l.id === listingId ? {...l, verificationStatus: 'Rejected', verified: false } : l));
    toast({
        variant: 'destructive',
        title: 'Listing Rejected',
        description: `Listing ${listingId} has been rejected.`
    });
  };

  const getStatusVariant = (status: LandListing['verificationStatus']) => {
     switch (status) {
          case 'Approved':
              return 'default';
          case 'Pending':
              return 'secondary';
          case 'Rejected':
              return 'destructive';
          default:
            return 'secondary';
      }
  }


  return (
    <>
    <div className="container mx-auto">
        <div className="flex items-center justify-between mb-4">
            <div>
                <h1 className="text-2xl font-bold">Admin Verification Portal</h1>
                <p className="text-muted-foreground">Review and verify new listings.</p>
            </div>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>All Listings Queue</CardTitle>
          <CardDescription>
            These listings require your review for approval.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Listing</TableHead>
                <TableHead className="hidden md:table-cell">Owner</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {listings.map((listing) => (
                <TableRow key={listing.id}>
                  <TableCell className="font-medium">
                     <Link href={`/marketplace/${listing.id}`} className="hover:underline">
                        {listing.title}
                      </Link>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{listing.owner.name}</TableCell>
                   <TableCell>
                      <Badge variant={getStatusVariant(listing.verificationStatus)}>
                        {listing.verificationStatus}
                      </Badge>
                   </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                       <Button variant="outline" size="sm" onClick={() => handleReviewClick(listing)}>
                        <FileText className="mr-2 h-3 w-3" /> Review Docs
                      </Button>
                      <Button variant="outline" size="sm" className="text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700" onClick={() => handleApprove(listing.id)} disabled={listing.verificationStatus === 'Approved'}>
                        <CheckCircle className="mr-2 h-3 w-3" /> Approve
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 border-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => handleReject(listing.id)} disabled={listing.verificationStatus === 'Rejected'}>
                        <XCircle className="mr-2 h-3 w-3" /> Reject
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
    <ReviewDocumentModal 
        isOpen={isModalOpen}
        onOpenChange={setModalOpen}
        listing={selectedListing}
        onApprove={handleApprove}
        onReject={handleReject}
    />
    </>
  );
}
