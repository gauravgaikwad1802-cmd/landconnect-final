'use client';
import { useState } from 'react';
import { landListings } from '@/lib/data';
import { notFound, useParams } from 'next/navigation';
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
  TrendingUp,
  AlertTriangle,
  Sprout,
  Star,
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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
  const { id } = params;
  const { toast } = useToast();
  
  const [isOfferModalOpen, setOfferModalOpen] = useState(false);
  const [isVisitModalOpen, setVisitModalOpen] = useState(false);
  const [isDocsModalOpen, setDocsModalOpen] = useState(false);
  const [isTourOpen, setTourOpen] = useState(false);
  const [isFavoriting, setIsFavoriting] = useState(false);
  const [isAnalyzingCrops, setIsAnalyzingCrops] = useState(false);
  const [cropAdvice, setCropAdvice] = useState<any>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const listing = landListings.find((l) => l.id === id);

  if (!listing) {
    notFound();
  }

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    toast({
      title: "Generating Report",
      description: "Preparing your professional land intelligence report...",
    });

    try {
      const response = await fetch(`/api/lands/${listing.id}/report/pdf`);
      if (!response.ok) throw new Error('Generation failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const safeTitle = listing.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      link.download = `LandReport_${safeTitle}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      toast({
        title: "Download Complete",
        description: "Land report has been saved to your device.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Download Failed",
        description: "There was an error generating your PDF report.",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const runCropAnalysis = async () => {
    setIsAnalyzingCrops(true);
    try {
      const res = await fetch('/api/ai/crop-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          soilPH: listing.soilPH,
          soilFertility: listing.soilFertility,
          waterAvailability: listing.waterAvailability,
          location: `${listing.district}, ${listing.state}`
        }),
      });
      const data = await res.json();
      setCropAdvice(data);
    } catch (e) {
      toast({ variant: 'destructive', title: 'AI Error', description: 'Failed to run crop advisor.' });
    } finally {
      setIsAnalyzingCrops(false);
    }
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
      toast({ variant: "destructive", title: "Error", description: "Failed to save favorite." });
    } finally {
      setIsFavoriting(false);
    }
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
              <div className="mt-6 flex gap-4">
                <div className="bg-primary/5 p-4 rounded-lg flex-1 border border-primary/10">
                   <div className="flex items-center gap-2 text-primary font-bold mb-1 text-sm">
                      <Star className="h-4 w-4 fill-primary" /> Owner Trust Score
                   </div>
                   <div className="flex items-center gap-4 mt-2">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={listing.owner.avatarUrl} />
                        <AvatarFallback>{listing.owner.name.substring(0,2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-bold">{listing.owner.name}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          {listing.owner.rating} <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" /> ({listing.owner.reviewCount} reviews)
                        </div>
                      </div>
                      {listing.owner.isVerifiedSeller && <Badge variant="secondary" className="bg-blue-50 text-blue-700 ml-auto text-[10px]">Verified Seller</Badge>}
                   </div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg flex-1 border border-orange-100">
                   <div className="flex items-center gap-2 text-orange-700 font-bold mb-1 text-sm">
                      <TrendingUp className="h-4 w-4" /> Market Potential
                   </div>
                   <p className="text-xs text-orange-600 mt-1 leading-relaxed">
                      This area is seeing a 12% YoY appreciation in industrial land value.
                   </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Crop Advisor Section */}
          {listing.purpose === 'Agriculture' && (
            <Card className="border-green-200 bg-green-50/30">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sprout className="h-6 w-6 text-green-600" />
                    <CardTitle>AI Crop Suitability Advisor</CardTitle>
                  </div>
                  {!cropAdvice && (
                    <Button size="sm" onClick={runCropAnalysis} disabled={isAnalyzingCrops}>
                      {isAnalyzingCrops ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Run AI Analysis'}
                    </Button>
                  )}
                </div>
                <CardDescription>Scientific suggestions based on soil pH ({listing.soilPH}) and fertility ({listing.soilFertility}).</CardDescription>
              </CardHeader>
              <CardContent>
                {isAnalyzingCrops ? (
                  <div className="py-8 text-center space-y-4">
                    <Loader2 className="mx-auto h-8 w-8 animate-spin text-green-600" />
                    <p className="text-sm italic">Analyzing chemical composition and local micro-climate...</p>
                  </div>
                ) : cropAdvice ? (
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      {cropAdvice.recommendedCrops.map((crop: any, i: number) => (
                        <div key={i} className="bg-white p-4 rounded-lg border border-green-100 shadow-sm">
                          <div className="flex justify-between items-center mb-2">
                            <h4 className="font-bold text-green-800">{crop.name}</h4>
                            <Badge variant="outline" className="text-[10px]">{crop.suitabilityScore}% Match</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mb-3">{crop.reason}</p>
                          <div className="grid grid-cols-2 gap-2 text-[10px]">
                             <div className="bg-muted p-1 rounded">Yield: <strong>{crop.expectedYield}</strong></div>
                             <div className="bg-green-50 p-1 rounded text-green-700">Profit: <strong>₹{crop.estimatedProfitPerAcre.toLocaleString()}/acre</strong></div>
                          </div>
                        </div>
                      ))}
                    </div>
                    {cropAdvice.environmentalWarnings.length > 0 && (
                      <div className="bg-red-50 p-3 rounded-md border border-red-100">
                        <h5 className="text-xs font-bold text-red-800 mb-1 flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" /> Critical Risks
                        </h5>
                        <ul className="text-[11px] text-red-700 list-disc pl-4 space-y-1">
                          {cropAdvice.environmentalWarnings.map((w: string, i: number) => <li key={i}>{w}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-4 text-sm text-muted-foreground italic">
                    Click "Run AI Analysis" to see which crops will yield the highest profit on this soil.
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Climate & Risk Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-6 w-6 text-orange-500" />
                <CardTitle>Climate Risk & Sustainability</CardTitle>
              </div>
              <CardDescription>Environmental factors affecting long-term investment security.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium uppercase text-muted-foreground">
                    <span>Flood Risk</span>
                    <span>{listing.climateRisk?.flood}%</span>
                  </div>
                  <Progress value={listing.climateRisk?.flood} className="h-2 bg-blue-100" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium uppercase text-muted-foreground">
                    <span>Drought Risk</span>
                    <span>{listing.climateRisk?.drought}%</span>
                  </div>
                  <Progress value={listing.climateRisk?.drought} className="h-2 bg-orange-100" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium uppercase text-muted-foreground">
                    <span>Heat Stress</span>
                    <span>{listing.climateRisk?.heatStress}%</span>
                  </div>
                  <Progress value={listing.climateRisk?.heatStress} className="h-2 bg-red-100" />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/40 rounded-lg">
                <div className="flex items-center gap-3">
                   <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Icons.water className="h-6 w-6" />
                   </div>
                   <div>
                      <p className="text-sm font-bold">Groundwater Table</p>
                      <p className="text-xs text-muted-foreground">Average depth in this grid: 12-18 meters</p>
                   </div>
                </div>
                <Badge variant={listing.climateRisk?.groundwater === 'Stable' ? 'default' : listing.climateRisk?.groundwater === 'Depleting' ? 'secondary' : 'destructive'} className="capitalize">
                   {listing.climateRisk?.groundwater}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Data & Map Section */}
          <Card>
            <CardHeader>
              <CardTitle>Land Data & Location</CardTitle>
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
                 <Button className="w-full" asChild variant="outline">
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
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href={`/compare?ids=${listing.id}`}>
                  <GitCompare className="mr-2 h-4 w-4" /> Compare Land
                </Link>
              </Button>
               <Button variant="outline" className="w-full justify-start" onClick={handleDownloadPdf} disabled={isDownloading}>
                {isDownloading ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Download className="mr-2 h-4 w-4" />}
                Download PDF Report
              </Button>
               <Button variant="outline" className="w-full justify-start" onClick={() => setTourOpen(true)}>
                <Eye className="mr-2 h-4 w-4" /> View Virtual Tour
              </Button>
            </CardContent>
          </Card>
          
           <Card className="bg-primary/5 border-primary/20">
             <CardHeader className="pb-2">
                <CardTitle className="text-primary text-sm">AI Investment Score</CardTitle>
             </CardHeader>
            <CardContent>
                <p className="text-center text-5xl font-bold text-primary">82<span className="text-2xl">/100</span></p>
                <p className="text-center text-[10px] text-primary/80 mt-1 uppercase tracking-widest font-bold">High Confidence</p>
                <Button className="w-full mt-4 h-8 text-xs" asChild>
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
