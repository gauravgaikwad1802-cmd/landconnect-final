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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from '@/components/ui/badge';
import { currentUser, landListings, offers, siteVisits, documentRequests } from '@/lib/data';
import Link from 'next/link';
import { format, formatDistanceToNow } from 'date-fns';
import { Eye, FileCheck2, FileX2 } from 'lucide-react';

export default function BuyerDashboardPage() {
  const buyerId = currentUser.id;
  
  const myOffers = offers.filter(o => o.buyerId === buyerId);
  const myVisits = siteVisits.filter(v => v.buyerId === buyerId);
  const myDocRequests = documentRequests.filter(d => d.buyerId === buyerId);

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

  return (
    <div className="container mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
            <h1 className="text-2xl font-bold">My Activity</h1>
            <p className="text-muted-foreground">Track your offers, site visits, and document requests.</p>
        </div>
      </div>
      <Tabs defaultValue="offers" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="offers">My Offers</TabsTrigger>
            <TabsTrigger value="visits">My Site Visits</TabsTrigger>
            <TabsTrigger value="documents">My Document Requests</TabsTrigger>
        </TabsList>
        <TabsContent value="offers">
            <Card>
                <CardHeader>
                    <CardTitle>My Offers</CardTitle>
                    <CardDescription>Status of offers you have made on properties.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Land</TableHead>
                                <TableHead>Your Offer</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Submitted</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {myOffers.map(offer => {
                                const listing = landListings.find(l => l.id === offer.landId);
                                return (
                                    <TableRow key={offer.id}>
                                        <TableCell className="font-medium hover:underline"><Link href={`/marketplace/${offer.landId}`}>{listing?.title || offer.landId}</Link></TableCell>
                                        <TableCell>₹{offer.amount.toLocaleString('en-IN')}</TableCell>
                                        <TableCell><Badge variant={getStatusVariant(offer.status)}>{offer.status}</Badge></TableCell>
                                        <TableCell>{formatDistanceToNow(new Date(offer.createdAt), { addSuffix: true })}</TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="visits">
            <Card>
                <CardHeader>
                    <CardTitle>My Site Visits</CardTitle>
                    <CardDescription>Status of your requested site visits.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Land</TableHead>
                                <TableHead>Requested Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Submitted</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {myVisits.map(visit => {
                                const listing = landListings.find(l => l.id === visit.landId);
                                return (
                                    <TableRow key={visit.id}>
                                        <TableCell className="font-medium hover:underline"><Link href={`/marketplace/${visit.landId}`}>{listing?.title || visit.landId}</Link></TableCell>
                                        <TableCell>{format(new Date(visit.visitDate), 'PPP')}</TableCell>
                                        <TableCell><Badge variant={getStatusVariant(visit.status)}>{visit.status}</Badge></TableCell>
                                        <TableCell>{formatDistanceToNow(new Date(visit.createdAt), { addSuffix: true })}</TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="documents">
            <Card>
                <CardHeader>
                    <CardTitle>My Document Requests</CardTitle>
                    <CardDescription>Status of your requests to view secure documents.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Land</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Submitted</TableHead>
                                <TableHead>Documents</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {myDocRequests.map(req => {
                                const listing = landListings.find(l => l.id === req.landId);
                                const isApproved = req.status === 'Approved';
                                return (
                                    <TableRow key={req.id}>
                                        <TableCell className="font-medium hover:underline"><Link href={`/marketplace/${req.landId}`}>{listing?.title || req.landId}</Link></TableCell>
                                        <TableCell><Badge variant={getStatusVariant(req.status)}>{req.status}</Badge></TableCell>
                                        <TableCell>{formatDistanceToNow(new Date(req.createdAt), { addSuffix: true })}</TableCell>
                                        <TableCell>
                                            {isApproved ? (
                                                <div className="flex flex-col gap-1 text-xs">
                                                {listing?.documents?.map(doc => (
                                                    <a href={doc.url} key={doc.id} className="flex items-center hover:underline text-blue-600">
                                                        <FileCheck2 className="h-3 w-3 mr-1" /> {doc.name}
                                                    </a>
                                                ))}
                                                </div>
                                            ) : (
                                                 <span className="text-xs text-muted-foreground flex items-center"><FileX2 className="h-3 w-3 mr-1"/> Access Denied</span>
                                            )}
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
