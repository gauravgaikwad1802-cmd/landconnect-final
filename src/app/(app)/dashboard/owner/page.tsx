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
import { landListings } from '@/lib/data';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Link from 'next/link';

export default function OwnerDashboardPage() {
  const ownerListings = landListings.filter((l) => l.owner.id === 'user-1');

  const getStatusVariant = (status: 'Pending' | 'Approved' | 'Rejected'): 'default' | 'secondary' | 'destructive' => {
      switch (status) {
          case 'Approved':
              return 'default';
          case 'Pending':
              return 'secondary';
          case 'Rejected':
              return 'destructive';
      }
  }

  return (
    <div className="container mx-auto">
        <div className="flex items-center justify-between mb-4">
            <div>
                <h1 className="text-2xl font-bold">Owner Dashboard</h1>
                <p className="text-muted-foreground">Manage your land listings.</p>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" /> Add New Listing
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
                <TableHead className="hidden md:table-cell">Size</TableHead>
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
                    {listing.sizeAcres} acres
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
    </div>
  );
}
