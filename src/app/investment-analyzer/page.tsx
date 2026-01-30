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
  PredictLandInvestmentScoreInput,
  PredictLandInvestmentScoreOutput,
  predictLandInvestmentScore,
} from '@/ai/flows/ai-land-investment-score';
import { Loader2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const formSchema = z.object({
  location: z.string().min(2, 'Location is required'),
  sizeAcres: z.coerce.number().min(0.1, 'Size must be at least 0.1 acres'),
  currentPrice: z.coerce.number().min(10000, 'Price must be at least ₹10,000'),
  soilFertilityScore: z.coerce.number().min(0).max(100, 'Score must be 0-100'),
  waterAvailabilityIndex: z.coerce.number().min(0).max(100, 'Index must be 0-100'),
  sustainabilityIndex: z.coerce.number().min(0).max(100, 'Index must be 0-100'),
});

export default function InvestmentAnalyzerPage() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<PredictLandInvestmentScoreOutput | null>(
    null
  );

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: 'Punjab',
      sizeAcres: 10,
      currentPrice: 7500000,
      soilFertilityScore: 88,
      waterAvailabilityIndex: 92,
      sustainabilityIndex: 85, // Assuming high sustainability
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResults(null);
    try {
      const result = await predictLandInvestmentScore(
        values as PredictLandInvestmentScoreInput
      );
      setResults(result);
    } catch (error) {
      console.error('AI investment score failed:', error);
      // Add a toast notification here
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">AI Land Investment Score</CardTitle>
          <CardDescription>
            Predict future value and appreciation potential of a land parcel.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="grid md:grid-cols-2 gap-4">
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
                name="sizeAcres"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Size (Acres)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 10" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currentPrice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Price (INR)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 7500000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="soilFertilityScore"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Soil Fertility Score (0-100)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 88" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="waterAvailabilityIndex"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Water Availability (0-100)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 92" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sustainabilityIndex"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sustainability Index (0-100)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 85" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {loading ? 'Predicting...' : 'Predict Investment Score'}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <div className="sticky top-24 h-min">
        <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader>
            <CardTitle>Analysis Result</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center p-8">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">AI is calculating...</p>
              </div>
            ) : results ? (
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <p className="text-sm font-medium">Investment Score</p>
                    <p className="text-sm text-muted-foreground">{results.confidenceRating} Confidence</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Progress value={results.investmentScore} className="w-full h-3" />
                    <span className="text-2xl font-bold text-primary">{results.investmentScore}/100</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                    <Card>
                        <CardHeader className="p-2 pb-0">
                            <CardDescription>Current Price</CardDescription>
                        </CardHeader>
                        <CardContent className="p-2">
                            <p className="text-lg font-bold">₹{form.getValues('currentPrice').toLocaleString('en-IN')}</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="p-2 pb-0">
                            <CardDescription>Future Price (1 Yr)</CardDescription>
                        </CardHeader>
                        <CardContent className="p-2">
                             <p className="text-lg font-bold text-primary">₹{results.futurePriceEstimate.toLocaleString('en-IN')}</p>
                        </CardContent>
                    </Card>
                </div>
                 <div>
                    <h4 className="font-medium text-sm mb-2">AI Explanation</h4>
                     <blockquote className="border-l-2 pl-4 italic text-sm text-muted-foreground">
                        "{results.explanation}"
                      </blockquote>
                 </div>

              </div>
            ) : (
              <div className="text-center p-8">
                <p className="text-muted-foreground">
                  Fill out the form to get an AI-powered investment analysis.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
