import { landListings } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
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
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Bookmark,
  MessageCircle,
  Download,
  GitCompare,
  Eye,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

type Props = {
  params: { id: string };
};

export default function LandDetailPage({ params }: Props) {
  const listing = landListings.find((l) => l.id === params.id);

  if (!listing) {
    notFound();
  }

  const documentImage = PlaceHolderImages.find(
    (p) => p.id === 'document-preview'
  );

  const soilCompositionData = [
    { name: 'Nitrogen', value: listing.soil.nitrogen },
    { name: 'Phosphorus', value: listing.soil.nutrients.phosphorus },
    { name: 'Potassium', value: listing.soil.nutrients.potassium },
  ];

  const sustainabilityData = [
    { name: 'Climate Impact', value: listing.sustainability.climateImpactRating },
    { name: 'Remaining', value: 5 - listing.sustainability.climateImpactRating },
  ];

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--muted))'];
  const SUSTAINABILITY_COLORS = {
    Green: 'bg-green-100 text-green-800 border-green-300',
    Moderate: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'High Risk': 'bg-red-100 text-red-800 border-red-300',
  };

  return (
    <div className="container mx-auto max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Header Section */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {listing.isVerified ? (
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
                    <Icons.location className="h-4 w-4" /> {listing.location}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">
                    ₹{listing.price.toLocaleString('en-IN')}
                  </p>
                  <p className="text-muted-foreground">
                    ({listing.sizeAcres} acres)
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative h-96 w-full rounded-lg overflow-hidden">
                <Image
                  src={listing.images[0].url}
                  alt={listing.title}
                  fill
                  className="object-cover"
                  data-ai-hint={listing.images[0].hint}
                />
              </div>
              <p className="mt-6 text-foreground/80">{listing.description}</p>
            </CardContent>
          </Card>

          {/* Scientific Profiling Section */}
          <Card>
            <CardHeader>
              <CardTitle>Scientific Profiling</CardTitle>
              <CardDescription>
                In-depth analysis of soil, water, and sustainability.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8">
              {/* Soil Profile */}
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Icons.soil className="text-primary h-5 w-5" /> Soil Profile
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <Card className="p-3">
                    <div className="text-muted-foreground">Fertility Score</div>
                    <div className="text-xl font-bold">
                      {listing.soil.fertilityScore}/100
                    </div>
                  </Card>
                  <Card className="p-3">
                    <div className="text-muted-foreground">pH Level</div>
                    <div className="text-xl font-bold">{listing.soil.ph}</div>
                  </Card>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-sm">
                    Nutrient Breakdown (kg/ha)
                  </h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={soilCompositionData} layout="vertical">
                      <XAxis type="number" hide />
                      <YAxis type="category" dataKey="name" width={80} tick={{fontSize: 12}} />
                      <Tooltip
                        cursor={{ fill: 'hsl(var(--muted))' }}
                        contentStyle={{
                          backgroundColor: 'hsl(var(--background))',
                          borderColor: 'hsl(var(--border))',
                        }}
                      />
                      <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Water & Sustainability */}
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Icons.water className="text-primary h-5 w-5" /> Water & Environment
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <Card className="p-3">
                    <div className="text-muted-foreground">Water Availability</div>
                    <div className="text-xl font-bold">
                      {listing.water.availabilityIndex}%
                    </div>
                  </Card>
                  <Card className="p-3">
                    <div className="text-muted-foreground">Pollution</div>
                    <div className="text-xl font-bold">
                      {listing.water.pollutionIndicator}
                    </div>
                  </Card>
                </div>
                <Separator />
                <h3 className="font-semibold flex items-center gap-2 pt-2">
                  <Icons.sustainability className="text-primary h-5 w-5" />{' '}
                  Sustainability
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-3 flex flex-col items-center justify-center">
                    <div className="text-muted-foreground mb-2">Climate Impact</div>
                    <ResponsiveContainer width={100} height={100}>
                      <PieChart>
                        <Pie
                          data={sustainabilityData}
                          cx="50%"
                          cy="50%"
                          innerRadius={30}
                          outerRadius={40}
                          dataKey="value"
                          stroke="none"
                        >
                          {sustainabilityData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                         <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-lg font-bold fill-foreground">
                            {listing.sustainability.climateImpactRating}/5
                        </text>
                      </PieChart>
                    </ResponsiveContainer>
                  </Card>
                  <div className="space-y-2 text-sm">
                     <Badge className={`w-full justify-center py-1 text-sm ${SUSTAINABILITY_COLORS[listing.sustainability.index]}`}>
                        {listing.sustainability.index}
                    </Badge>
                     <div className="flex items-center gap-2"><Icons.floodRisk className="h-4 w-4 text-muted-foreground"/> Flood Risk: <strong>{listing.sustainability.floodRisk}</strong></div>
                     <div className="flex items-center gap-2"><Icons.droughtRisk className="h-4 w-4 text-muted-foreground"/> Drought Risk: <strong>{listing.sustainability.droughtRisk}</strong></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Sidebar */}
        <div className="space-y-6 lg:sticky top-24 h-min">
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Image
                src={listing.owner.avatarUrl}
                alt={listing.owner.name}
                width={56}
                height={56}
                className="rounded-full"
              />
              <div>
                <CardTitle>{listing.owner.name}</CardTitle>
                <CardDescription>Verified Owner</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" asChild>
                <Link href="/chat">
                    <MessageCircle className="mr-2 h-4 w-4" /> Contact Owner
                </Link>
              </Button>
              <Button variant="outline" className="w-full">
                Make an Offer
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-2">
               <Button variant="outline" className="w-full justify-start">
                <Bookmark className="mr-2 h-4 w-4" /> Add to Favorites
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/compare">
                    <GitCompare className="mr-2 h-4 w-4" /> Compare Land
                </Link>
              </Button>
               <Button variant="outline" className="w-full justify-start">
                <Download className="mr-2 h-4 w-4" /> Download PDF Report
              </Button>
               <Button variant="outline" className="w-full justify-start">
                <Eye className="mr-2 h-4 w-4" /> View Virtual Tour
              </Button>
               {documentImage && (
                <Link href={documentImage.imageUrl} target="_blank">
                    <Button variant="secondary" className="w-full justify-start">
                        <Icons.verified className="mr-2 h-4 w-4" /> Preview Documents
                    </Button>
                </Link>
                )}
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
  );
}
