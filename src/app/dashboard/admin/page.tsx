'use client'; 

import { useState } from 'react'; 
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
import { CheckCircle, FileText, XCircle, ShieldCheck, AlertCircle, FileSearch } from 'lucide-react';
import Link from 'next/link';
import { ReviewDocumentModal } from './_components/review-document-modal'; 
import { LandListing, LandDocument } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function AdminPortalPage() {
  const [listings, setListings] = useState<LandListing[]>(initialLandListings);
  const [selectedListing, setSelectedListing] = useState<LandListing | null>(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const { toast } = useToast();

  const handleReviewClick = (listing: LandListing) => {
    setSelectedListing(listing);
    setModalOpen(true);
  };
  
  const handleDocStatusChange = (listingId: string, docId: string, status: 'Approved' | 'Rejected') => {
    setListings(prev => prev.map(l => {
      if (l.id === listingId) {
        const updatedDocs = l.documents?.map(d => d.id === docId ? { ...d, status } : d);
        
        // Logic: Verified if 7/12, 8A, and Sale Deed are approved
        const approvedTypes = updatedDocs?.filter(d => d.status === 'Approved').map(d => d.type) || [];
        const isVerified = ['7/12 Extract', '8A Extract', 'Sale Deed'].every(type => 
          approvedTypes.includes(type as any)
        );

        return { 
          ...l, 
          documents: updatedDocs,
          verified: isVerified,
          verificationStatus: isVerified ? 'Approved' : 'Pending'
        };
      }
      return l;
    }));
  };

  const getOverallStatus = (listing: LandListing) => {
    const totalDocs = listing.documents?.length || 0;
    const approvedDocs = listing.documents?.filter(d => d.status === 'Approved').length || 0;
    
    if (listing.verified) return <Badge className="bg-green-600">Verified ✅</Badge>;
    if (totalDocs > 0) return <Badge variant="secondary">{approvedDocs}/{totalDocs} Docs Approved</Badge>;
    return <Badge variant="outline">No Docs</Badge>;
  };

  return (
    <>
    <div className="container mx-auto py-8">
        <div className="flex items-center justify-between mb-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Admin Verification Center</h1>
                <p className="text-muted-foreground">Comprehensive document review and fraud prevention portal.</p>
            </div>
            <div className="flex gap-4">
              <Card className="px-4 py-2 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-green-600" />
                <div className="text-sm">
                  <p className="font-bold">{listings.filter(l => l.verified).length}</p>
                  <p className="text-[10px] text-muted-foreground uppercase">Verified</p>
                </div>
              </Card>
              <Card className="px-4 py-2 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div className="text-sm">
                  <p className="font-bold">{listings.filter(l => !l.verified && l.documents?.length).length}</p>
                  <p className="text-[10px] text-muted-foreground uppercase">Review Required</p>
                </div>
              </Card>
            </div>
        </div>

      <Card>
        <CardHeader>
          <CardTitle>Queue by Property</CardTitle>
          <CardDescription>
            Properties require 7/12, 8A, and Sale Deed approval for full verification.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Property Listing</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Compliance Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {listings.map((listing) => (
                <TableRow key={listing.id}>
                  <TableCell className="font-medium">
                     <div className="flex flex-col">
                        <span className="hover:underline cursor-pointer">{listing.title}</span>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase">{listing.id}</span>
                     </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p>{listing.owner.name}</p>
                      <p className="text-[10px] text-muted-foreground">{listing.owner.email}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{listing.district}, {listing.state}</TableCell>
                   <TableCell>
                      {getOverallStatus(listing)}
                   </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" onClick={() => handleReviewClick(listing)}>
                      <FileSearch className="mr-2 h-4 w-4" /> Review Documents
                    </Button>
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
        onDocStatusChange={handleDocStatusChange}
    />
    </>
  );
}
