'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  LandRecommendationInput,
  LandRecommendationOutput,
  recommendLands,
} from '@/ai/flows/ai-land-recommendation';
import { landListings } from '@/lib/data';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/icons';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  budget: z.coerce.number().min(100000, 'Budget must be at least ₹1,00,000'),
  location: z.string().min(2, 'Location is required'),
  purpose: z.enum(['Agriculture', 'Housing', 'Industry']),
});

export default function AiCenterPage() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<LandRecommendationOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      budget: 5000000,
      location: 'Maharashtra',
      purpose: 'Agriculture',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResults(null);
    try {
      const result = await recommendLands(values as LandRecommendationInput);
      setResults(result);
    } catch (error) {
      console.error('AI recommendation failed:', error);
      // You can add a toast notification here to inform the user
    } finally {
      setLoading(false);
    }
  }

  const getListingById = (id: string) =>
    landListings.find((l) => l.id === id);

  return (
    <div className="container mx-auto max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Find the Best Land for Your Purpose</CardTitle>
          <CardDescription>
            Let our AI engine recommend the perfect land parcels based on your
            needs.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="grid md:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Budget (INR)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 5000000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Punjab" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="purpose"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Purpose</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a purpose" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Agriculture">Agriculture</SelectItem>
                        <SelectItem value="Housing">Housing</SelectItem>
                        <SelectItem value="Industry">Industry</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {loading ? 'Analyzing...' : 'Get Recommendations'}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {loading && (
        <div className="text-center p-8">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">AI is thinking...</p>
        </div>
      )}

      {results && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Top 3 Recommendations</h2>
          <div className="grid md:grid-cols-1 gap-6">
            {results.recommendations.map((rec, index) => {
              const listing = getListingById(rec.landId);
              if (!listing) {
                // Mock card for when AI gives an ID not in our data
                 return (
                  <Card key={index} className="overflow-hidden">
                    <CardHeader>
                      <CardTitle>AI Recommended Land (ID: {rec.landId})</CardTitle>
                    </CardHeader>
                    <CardContent>
                       <p className="text-sm text-muted-foreground mb-2">Match Score: <strong>{rec.matchScore}%</strong></p>
                      <p className="italic">"{rec.explanation}"</p>
                    </CardContent>
                  </Card>
                 )
              }
              return (
                <Card key={listing.id} className="overflow-hidden flex flex-col md:flex-row">
                  <div className="md:w-1/3">
                    <Image
                      src={listing.images[0].url}
                      alt={listing.title}
                      width={400}
                      height={250}
                      className="object-cover h-full w-full"
                      data-ai-hint={listing.images[0].hint}
                    />
                  </div>
                  <div className="md:w-2/3 flex flex-col">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-1">
                         {listing.isVerified && <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                          <Icons.verified className="mr-1 h-3 w-3" />
                          Verified
                        </Badge>}
                        <Badge variant="outline">{listing.purpose}</Badge>
                      </div>
                      <CardTitle>{listing.title}</CardTitle>
                      <CardDescription>{listing.location}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="font-semibold text-lg">
                        ₹{listing.price.toLocaleString('en-IN')}
                      </p>
                      <p className="text-sm text-muted-foreground mt-4 mb-2">
                        <strong>AI Analysis (Match Score: {rec.matchScore}%)</strong>
                      </p>
                      <blockquote className="border-l-2 pl-4 italic">
                        "{rec.explanation}"
                      </blockquote>
                    </CardContent>
                    <CardFooter>
                      <Button asChild size="sm">
                        <Link href={`/marketplace/${listing.id}`}>View Details</Link>
                      </Button>
                    </CardFooter>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
