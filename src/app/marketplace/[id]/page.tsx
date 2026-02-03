'use client';
import { useState } from 'react';
import { landListings } from '@/lib/data';
import { notFound, useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { Separator } from '@/components/ui/separator';
import {
  Bookmark,
  Download,
  GitCompare,
  Eye,
  Globe,
  Handshake,
  CalendarCheck,
  FileText,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

import { MakeOfferModal } from './_components/make-offer-modal';
import { RequestVisitModal } from './_components/request-visit-modal';
import { RequestDocsModal } from './_components/request-docs-modal';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const MapDisplay = dynamic(() => import('@/components/map-display'), {
  ssr: false,
  loading: () => <div className="h-64 bg-muted animate-pulse" />,
});

export default function LandDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const { toast } = useToast();
  
  const [isOfferModalOpen, setOfferModalOpen] = useState(false);
  const [isVisitModalOpen, setVisitModalOpen] = useState(false);
  const [isDocsModalOpen, setDocsModalOpen] = useState(false);
  const [isTourOpen, setTourOpen] = useState(false);
  const [isFavoriting, setIsFavoriting] = useState(false);

  const listing = landListings.find((l) => l.id === id);

  if (!listing) {
    notFound();
  }

  const handleDownloadPdf = () => {
    toast({
      title: "Generating Report",
      description: "Your detailed land report is being generated...",
    });
    window.open(`/api/lands/${listing.id}/report/pdf`, '_blank');
  };

  const handleAddToFavorites = async () => {
    setIsFavoriting(true);
    try {
      const res = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ landId: listing.id, userId: 'user-buyer-1' }),
      });
      if (!res.ok) throw new Error();
      toast({
        title: "Added to Favorites",
        description: "The property has been saved to your activity dashboard.",
      });
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to save favorite.",
      });
    } finally {
      setIsFavoriting(false);
    }
  };

  const handleCompare = () => {
    // Navigate to compare page with the current ID as a starting point
    router.push(`/compare?ids=${listing.id}`);
  };

  return (
    <>
    <div className="container mx-auto max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Header Section */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {listing.verified ? (
                      <Badge variant="default" className="bg-green-600 hover:bg-green-700 text-primary-foreground">
                        <Icons.verified className="mr-1 h-3 w-3" />
                        Government Verified
                      </Badge>
                    ) : (
                      <Badge variant="secondary">
                        <Icons.unverified className="mr-1 h-3 w-3" />
                        Verification Pending
                      </Badge>
                    )}
                     <Badge variant="outline" className="border-blue-300 bg-blue-50 text-blue-800">
                        <Icons.blockchain className="mr-1 h-3 w-3" />
                        Blockchain Proof
                      </Badge>
                  </div>
                  <CardTitle className="text-3xl font-bold font-headline">
                    {listing.title}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2 text-md mt-1">
                    <Icons.location className="h-4 w-4" /> {`${listing.village}, ${listing.district}, ${listing.state}`}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">
                    ₹{listing.price.toLocaleString('en-IN')}
                  </p>
                  <p className="text-muted-foreground">
                    ({listing.area} acres)
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative h-96 w-full rounded-lg overflow-hidden bg-muted flex items-center justify-center">
                 <Icons.logo className="h-24 w-24 text-muted-foreground/50"/>
              </div>
              <p className="mt-6 text-foreground/80">{`A premier plot of ${listing.area} acres in ${listing.village}, perfect for ${listing.purpose}. This land offers significant potential with a soil fertility score of ${listing.soilFertility} and ${listing.waterAvailability.toLowerCase()} water availability.`}</p>
            </CardContent>
          </Card>

          {/* Data & Map Section */}
          <Card>
            <CardHeader>
              <CardTitle>Land Data & Location</CardTitle>
              <CardDescription>
                Key metrics and geographical location of the property.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-semibold">Key Metrics</h3>
                <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><span>Soil Fertility:</span> <span className="font-bold">{listing.soilFertility}/100</span></li>
                    <li className="flex justify-between"><span>Soil pH:</span> <span className="font-bold">{listing.soilPH}</span></li>
                    <li className="flex justify-between"><span>Sustainability Score:</span> <span className="font-bold">{listing.sustainabilityScore}/100</span></li>
                    <li className="flex justify-between"><span>Water Availability:</span> <Badge variant={listing.waterAvailability === 'High' ? 'default' : listing.waterAvailability === 'Moderate' ? 'secondary' : 'destructive'}>{listing.waterAvailability}</Badge></li>
                </ul>
                <Separator />
                 <Button className="w-full" asChild>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${listing.lat},${listing.lng}`} target="_blank" rel="noopener noreferrer">
                        <Globe className="mr-2 h-4 w-4"/>
                        Open in Google Maps
                    </a>
                </Button>
              </div>
              <div className="h-64 md:h-auto w-full rounded-lg overflow-hidden">
                <MapDisplay listings={[listing]} center={[listing.lat, listing.lng]} zoom={14} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Sidebar */}
        <div className="space-y-6 lg:sticky top-24 h-min">
          <Card>
            <CardHeader>
                <CardTitle>Owner Interaction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <Button className="w-full" onClick={() => setOfferModalOpen(true)}>
                    <Handshake className="mr-2 h-4 w-4" /> Make an Offer
                </Button>
                <Button variant="outline" className="w-full" onClick={() => setVisitModalOpen(true)}>
                    <CalendarCheck className="mr-2 h-4 w-4" /> Request Site Visit
                </Button>
                 <Button variant="outline" className="w-full" onClick={() => setDocsModalOpen(true)}>
                    <FileText className="mr-2 h-4 w-4" /> Request Documents
                </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-2">
               <Button variant="outline" className="w-full justify-start" onClick={handleAddToFavorites} disabled={isFavoriting}>
                {isFavoriting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Bookmark className="mr-2 h-4 w-4" />}
                Add to Favorites
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={handleCompare}>
                <GitCompare className="mr-2 h-4 w-4" /> Compare Land
              </Button>
               <Button variant="outline" className="w-full justify-start" onClick={handleDownloadPdf}>
                <Download className="mr-2 h-4 w-4" /> Download PDF Report
              </Button>
               <Button variant="outline" className="w-full justify-start" onClick={() => setTourOpen(true)}>
                <Eye className="mr-2 h-4 w-4" /> View Virtual Tour
              </Button>
            </CardContent>
          </Card>
           <Card className="bg-primary/5 border-primary/20">
             <CardHeader>
                <CardTitle className="text-primary">AI Investment Score</CardTitle>
             </CardHeader>
            <CardContent>
                <p className="text-center text-5xl font-bold text-primary">82<span className="text-2xl">/100</span></p>
                <p className="text-center text-sm text-primary/80 mt-1">High Confidence</p>
                <Button className="w-full mt-4" asChild>
                  <Link href="/investment-analyzer">
                    Run Full Analysis
                  </Link>
                </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
    <MakeOfferModal isOpen={isOfferModalOpen} onOpenChange={setOfferModalOpen} listing={listing} />
    <RequestVisitModal isOpen={isVisitModalOpen} onOpenChange={setVisitModalOpen} listing={listing} />
    <RequestDocsModal isOpen={isDocsModalOpen} onOpenChange={setDocsModalOpen} listing={listing} />
    
    <Dialog open={isTourOpen} onOpenChange={setTourOpen}>
      <DialogContent className="max-w-4xl h-[60vh] flex flex-col items-center justify-center text-center">
        <DialogHeader>
          <DialogTitle>Virtual 360° Tour Preview</DialogTitle>
        </DialogHeader>
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
            <Eye className="h-12 w-12 text-primary" />
          </div>
          <div>
            <p className="text-lg font-medium">Virtual Tour Engine Loading...</p>
            <p className="text-muted-foreground">Integrating 360° panorama for "{listing.title}"</p>
            <p className="text-xs text-muted-foreground mt-4 italic">Placeholder for immersive spatial view.</p>
          </div>
          <Button variant="outline" onClick={() => setTourOpen(false)}>Close Preview</Button>
        </div>
      </DialogContent>
    </Dialog>
    </>
  );
}
