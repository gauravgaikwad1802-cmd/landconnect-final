'use client';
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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { currentUser, landListings, offers, siteVisits, documentRequests } from '@/lib/data';
import type { Offer, SiteVisit, DocumentRequest } from '@/lib/types';
import { MoreHorizontal, PlusCircle, Check, X, Handshake, MessageSquare, Calendar, FileCheck2, FileX2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { useState } from 'react';
import { format, formatDistanceToNow } from 'date-fns';

export default function OwnerDashboardPage() {
  // In a real app, this would be fetched based on the logged-in user
  const ownerId = 'user-1'; 
  
  const [myOffers, setMyOffers] = useState<Offer[]>(offers.filter(o => o.ownerId === ownerId));
  const [myVisits, setMyVisits] = useState<SiteVisit[]>(siteVisits.filter(v => v.ownerId === ownerId));
  const [myDocRequests, setMyDocRequests] = useState<DocumentRequest[]>(documentRequests.filter(d => d.ownerId === ownerId));
  
  const ownerListings = landListings.filter((l) => l.owner.id === ownerId);

  const getStatusVariant = (status: 'Pending' | 'Approved' | 'Rejected' | 'Accepted' | 'Declined' | 'Countered'): 'default' | 'secondary' | 'destructive' => {
      switch (status) {
          case 'Approved':
          case 'Accepted':
              return 'default';
          case 'Pending':
              return 'secondary';
          case 'Rejected':
          case 'Declined':
          case 'Countered':
              return 'destructive';
          default:
            return 'secondary';
      }
  }
  
  const handleOfferStatusChange = (offerId: string, status: Offer['status']) => {
    setMyOffers(currentOffers => currentOffers.map(o => o.id === offerId ? {...o, status} : o));
    // In a real app, you'd also call an API here.
  };

  const handleVisitStatusChange = (visitId: string, status: SiteVisit['status']) => {
    setMyVisits(currentVisits => currentVisits.map(v => v.id === visitId ? {...v, status} : v));
  };
  
  const handleDocStatusChange = (docId: string, status: DocumentRequest['status']) => {
     setMyDocRequests(currentRequests => currentRequests.map(d => d.id === docId ? {...d, status} : d));
  };

  return (
    <div className="container mx-auto space-y-8">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-2xl font-bold">Owner Dashboard</h1>
                <p className="text-muted-foreground">Manage your land listings and interactions.</p>
            </div>
            <Button asChild>
                <Link href="/dashboard/add-listing">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add New Listing
                </Link>
            </Button>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>My Listings</CardTitle>
          <CardDescription>
            A list of your land parcels on LandConnect.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Price</TableHead>
                <TableHead className="hidden md:table-cell">Area</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ownerListings.map((listing) => (
                <TableRow key={listing.id}>
                  <TableCell className="font-medium">
                      <Link href={`/marketplace/${listing.id}`} className="hover:underline">
                        {listing.title}
                      </Link>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(listing.verificationStatus)}>
                      {listing.verificationStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    ₹{listing.price.toLocaleString('en-IN')}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {listing.area} acres
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Manage Chat</DropdownMenuItem>
                        <DropdownMenuItem>View Analytics</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Offers Received</CardTitle>
            <CardDescription>Review and respond to offers from potential buyers.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Land</TableHead>
                        <TableHead>Offer Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Received</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {myOffers.map(offer => {
                        const listing = landListings.find(l => l.id === offer.landId);
                        return (
                            <TableRow key={offer.id}>
                                <TableCell className="font-medium">{listing?.title || offer.landId}</TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span>₹{offer.amount.toLocaleString('en-IN')}</span>
                                        {offer.status === 'Countered' && offer.counterOfferAmount && (
                                            <span className="text-xs text-orange-500">You countered: ₹{offer.counterOfferAmount.toLocaleString('en-IN')}</span>
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell><Badge variant={getStatusVariant(offer.status)}>{offer.status}</Badge></TableCell>
                                <TableCell>{formatDistanceToNow(new Date(offer.createdAt), { addSuffix: true })}</TableCell>
                                <TableCell className="flex gap-2">
                                    <Button size="sm" variant="outline" onClick={() => handleOfferStatusChange(offer.id, 'Accepted')} disabled={offer.status !== 'Pending'}><Check className="h-4 w-4 mr-1"/> Accept</Button>
                                    <Button size="sm" variant="outline" onClick={() => handleOfferStatusChange(offer.id, 'Rejected')} disabled={offer.status !== 'Pending'}><X className="h-4 w-4 mr-1"/> Reject</Button>
                                    <Button size="sm" variant="outline" onClick={() => handleOfferStatusChange(offer.id, 'Countered')} disabled={offer.status !== 'Pending'}><Handshake className="h-4 w-4 mr-1"/> Counter</Button>
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
            <CardTitle>Site Visit Requests</CardTitle>
            <CardDescription>Manage appointments for property viewings.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Land</TableHead>
                        <TableHead>Requested Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Received</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {myVisits.map(visit => {
                        const listing = landListings.find(l => l.id === visit.landId);
                        return (
                            <TableRow key={visit.id}>
                                <TableCell className="font-medium">{listing?.title || visit.landId}</TableCell>
                                <TableCell>{format(new Date(visit.visitDate), 'PPP')}</TableCell>
                                <TableCell><Badge variant={getStatusVariant(visit.status)}>{visit.status}</Badge></TableCell>
                                <TableCell>{formatDistanceToNow(new Date(visit.createdAt), { addSuffix: true })}</TableCell>
                                <TableCell className="flex gap-2">
                                    <Button size="sm" variant="outline" onClick={() => handleVisitStatusChange(visit.id, 'Approved')} disabled={visit.status !== 'Pending'}><Calendar className="h-4 w-4 mr-1"/> Approve</Button>
                                    <Button size="sm" variant="outline" onClick={() => handleVisitStatusChange(visit.id, 'Declined')} disabled={visit.status !== 'Pending'}><X className="h-4 w-4 mr-1"/> Decline</Button>
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Document Requests</CardTitle>
            <CardDescription>Grant or deny access to your property's secure documents.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Land</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Received</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {myDocRequests.map(req => {
                        const listing = landListings.find(l => l.id === req.landId);
                        return (
                            <TableRow key={req.id}>
                                <TableCell className="font-medium">{listing?.title || req.landId}</TableCell>
                                <TableCell><Badge variant={getStatusVariant(req.status)}>{req.status}</Badge></TableCell>
                                <TableCell>{formatDistanceToNow(new Date(req.createdAt), { addSuffix: true })}</TableCell>
                                <TableCell className="flex gap-2">
                                    <Button size="sm" variant="outline" onClick={() => handleDocStatusChange(req.id, 'Approved')} disabled={req.status !== 'Pending'}><FileCheck2 className="h-4 w-4 mr-1"/> Approve</Button>
                                    <Button size="sm" variant="outline" onClick={() => handleDocStatusChange(req.id, 'Declined')} disabled={req.status !== 'Pending'}><FileX2 className="h-4 w-4 mr-1"/> Decline</Button>
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

    </div>
  );
}
