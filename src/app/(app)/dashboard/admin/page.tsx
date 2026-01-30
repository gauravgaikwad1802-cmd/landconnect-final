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
import { landListings } from '@/lib/data';
import { CheckCircle, FileText, XCircle } from 'lucide-react';
import Link from 'next/link';

export default function AdminPortalPage() {
  const pendingListings = landListings.filter(
    (l) => l.verificationStatus === 'Pending'
  );

  return (
    <div className="container mx-auto">
        <div className="flex items-center justify-between mb-4">
            <div>
                <h1 className="text-2xl font-bold">Admin Verification Portal</h1>
                <p className="text-muted-foreground">Review and verify new listings.</p>
            </div>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Pending Listings Queue</CardTitle>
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
                <TableHead className="hidden md:table-cell">Location</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingListings.map((listing) => (
                <TableRow key={listing.id}>
                  <TableCell className="font-medium">
                     <Link href={`/marketplace/${listing.id}`} className="hover:underline">
                        {listing.title}
                      </Link>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{listing.owner.name}</TableCell>
                   <TableCell className="hidden md:table-cell">{listing.location}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                       <Button variant="outline" size="sm">
                        <FileText className="mr-2 h-3 w-3" /> Review Docs
                      </Button>
                      <Button variant="outline" size="sm" className="text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700">
                        <CheckCircle className="mr-2 h-3 w-3" /> Approve
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 border-red-600 hover:bg-red-50 hover:text-red-700">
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
  );
}
