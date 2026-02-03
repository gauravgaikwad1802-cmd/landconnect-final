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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { currentUser, landListings, offers, siteVisits, documentRequests } from '@/lib/data';
import type { Offer, SiteVisit, DocumentRequest } from '@/lib/types';
import { MoreHorizontal, PlusCircle, Check, X, Handshake, MessageSquare, Calendar, FileCheck2, FileX2, Eye } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { useState } from 'react';
import { format, formatDistanceToNow } from 'date-fns';

export default function OwnerDashboardPage() {
  const ownerId = 'user-1'; 
  
  const [myOffers, setMyOffers] = useState<Offer[]>(offers.filter(o => o.ownerId === ownerId));
  const [myVisits, setMyVisits] = useState<SiteVisit[]>(siteVisits.filter(v => v.ownerId === ownerId));
  const [myDocRequests, setMyDocRequests] = useState<DocumentRequest[]>(documentRequests.filter(d => d.ownerId === ownerId));
  
  const ownerListings = landListings.filter((l) => l.owner.id === ownerId);

  const getStatusVariant = (status: any) => {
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
                <h1 className="text-2xl font-bold tracking-tight">Owner Management Console</h1>
                <p className="text-muted-foreground text-sm">Oversee property listings, legal verifications, and buyer negotiations.</p>
            </div>
            <Button asChild>
                <Link href="/dashboard/add-listing">
                    <PlusCircle className="mr-2 h-4 w-4" /> New Listing
                </Link>
            </Button>
        </div>

      <Tabs defaultValue="listings" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
          <TabsTrigger value="listings">My Properties</TabsTrigger>
          <TabsTrigger value="offers">Negotiations</TabsTrigger>
          <TabsTrigger value="visits">Site Visits</TabsTrigger>
          <TabsTrigger value="documents">Legal Requests</TabsTrigger>
        </TabsList>

        <TabsContent value="listings" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Portfolio Overview</CardTitle>
              <CardDescription>All your active and pending property listings.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Land Profile</TableHead>
                    <TableHead>Compliance</TableHead>
                    <TableHead className="hidden md:table-cell">Valuation</TableHead>
                    <TableHead className="hidden md:table-cell">Dimensions</TableHead>
                    <TableHead className="text-right">Manage</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ownerListings.map((listing) => (
                    <TableRow key={listing.id}>
                      <TableCell className="font-medium">
                          <Link href={`/marketplace/${listing.id}`} className="hover:underline block font-bold">
                            {listing.title}
                          </Link>
                          <span className="text-[10px] text-muted-foreground uppercase">{listing.village}, {listing.district}</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(listing.verificationStatus)} className="text-[10px] h-5">
                          {listing.verificationStatus}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-sm">
                        ₹{listing.price.toLocaleString('en-IN')}
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-sm">
                        {listing.area} Acres
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem><Eye className="mr-2 h-4 w-4" /> View Public Page</DropdownMenuItem>
                            <DropdownMenuItem>Edit Details</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Archive Listing</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="offers" className="mt-6">
          <Card>
            <CardHeader>
                <CardTitle>Buyer Negotiations</CardTitle>
                <CardDescription>Manage incoming price offers and deal structures.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Property</TableHead>
                            <TableHead>Offer Struct.</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {myOffers.map(offer => {
                            const listing = landListings.find(l => l.id === offer.landId);
                            return (
                                <TableRow key={offer.id}>
                                    <TableCell className="font-medium">
                                       <span className="block font-bold">{listing?.title || offer.landId}</span>
                                       <span className="text-[10px] text-muted-foreground italic">Buyer ID: {offer.buyerId}</span>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="font-bold">₹{offer.amount.toLocaleString('en-IN')}</span>
                                            {offer.status === 'Countered' && offer.counterOfferAmount && (
                                                <span className="text-[10px] text-orange-600 font-bold uppercase">Your Counter: ₹{offer.counterOfferAmount.toLocaleString()}</span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell><Badge variant={getStatusVariant(offer.status)}>{offer.status}</Badge></TableCell>
                                    <TableCell className="text-right">
                                       <div className="flex justify-end gap-2">
                                          <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-green-600" onClick={() => handleOfferStatusChange(offer.id, 'Accepted')} disabled={offer.status !== 'Pending'}>
                                             <Check className="h-4 w-4" />
                                          </Button>
                                          <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-red-600" onClick={() => handleOfferStatusChange(offer.id, 'Rejected')} disabled={offer.status !== 'Pending'}>
                                             <X className="h-4 w-4" />
                                          </Button>
                                          <Button size="sm" variant="outline" className="h-8 px-2" onClick={() => handleOfferStatusChange(offer.id, 'Countered')} disabled={offer.status !== 'Pending'}>
                                             Counter
                                          </Button>
                                       </div>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="visits" className="mt-6">
          <Card>
            <CardHeader>
                <CardTitle>Site Viewing Schedule</CardTitle>
                <CardDescription>Manage requested physical visits to your land parcels.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Land Parcel</TableHead>
                            <TableHead>Target Date</TableHead>
                            <TableHead>Workflow</TableHead>
                            <TableHead className="text-right">Manage</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {myVisits.map(visit => {
                            const listing = landListings.find(l => l.id === visit.landId);
                            return (
                                <TableRow key={visit.id}>
                                    <TableCell className="font-medium font-bold">{listing?.title || visit.landId}</TableCell>
                                    <TableCell className="text-sm">{format(new Date(visit.visitDate), 'PPP')}</TableCell>
                                    <TableCell><Badge variant={getStatusVariant(visit.status)}>{visit.status}</Badge></TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button size="sm" variant="outline" className="h-8 px-2 bg-green-50 text-green-700 hover:bg-green-100" onClick={() => handleVisitStatusChange(visit.id, 'Approved')} disabled={visit.status !== 'Pending'}><Check className="h-4 w-4 mr-1"/> Approve</Button>
                                            <Button size="sm" variant="outline" className="h-8 px-2 bg-red-50 text-red-700 hover:bg-red-100" onClick={() => handleVisitStatusChange(visit.id, 'Declined')} disabled={visit.status !== 'Pending'}><X className="h-4 w-4 mr-1"/> Decline</Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="mt-6">
          <Card>
            <CardHeader>
                <CardTitle>Secure Document Disclosure</CardTitle>
                <CardDescription>Handle buyer requests to access private legal and soil records.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Listing</TableHead>
                            <TableHead>Request Status</TableHead>
                            <TableHead className="text-right">Grant Access</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {myDocRequests.map(req => {
                            const listing = landListings.find(l => l.id === req.landId);
                            return (
                                <TableRow key={req.id}>
                                    <TableCell className="font-medium font-bold">{listing?.title || req.landId}</TableCell>
                                    <TableCell><Badge variant={getStatusVariant(req.status)}>{req.status}</Badge></TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button size="sm" variant="outline" className="h-8 px-2 border-primary/20 hover:bg-primary/10" onClick={() => handleDocStatusChange(req.id, 'Approved')} disabled={req.status !== 'Pending'}><FileCheck2 className="h-4 w-4 mr-1"/> Authorize</Button>
                                            <Button size="sm" variant="outline" className="h-8 px-2" onClick={() => handleDocStatusChange(req.id, 'Declined')} disabled={req.status !== 'Pending'}><FileX2 className="h-4 w-4 mr-1"/> Deny</Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
