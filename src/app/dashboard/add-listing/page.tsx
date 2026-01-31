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
  FormDescription,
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
import { useToast } from '@/hooks/use-toast';
import { Loader2, FileUp, FileCheck, AlertTriangle } from 'lucide-react';
import {
  verifyDocument,
  DocumentVerificationOutput,
} from '@/ai/flows/ai-document-verifier';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';

const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  state: z.string().min(2, 'State is required'),
  district: z.string().min(2, 'District is required'),
  village: z.string().min(2, 'Village is required'),
  price: z.coerce.number().min(10000, 'Price must be at least ₹10,000'),
  area: z.coerce.number().min(0.1, 'Area must be at least 0.1 acres'),
  purpose: z.enum([
    'Agriculture',
    'Housing',
    'Industry',
    'Commercial',
    'Mixed-Use',
  ]),
});

type FormValues = z.infer<typeof formSchema>;

export default function AddListingPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [documentDataUri, setDocumentDataUri] = useState<string | null>(null);
  const [verificationResult, setVerificationResult] =
    useState<DocumentVerificationOutput | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      state: 'Maharashtra',
      district: '',
      village: '',
      price: 1000000,
      area: 1,
      purpose: 'Agriculture',
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setDocumentFile(file);
      setVerificationResult(null);

      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUri = e.target?.result as string;
        setDocumentDataUri(dataUri);
        setIsVerifying(true);
        try {
          const result = await verifyDocument({ documentDataUri: dataUri });
          setVerificationResult(result);
          toast({
            title: 'Document Analysis Complete',
            description: `AI fraud risk assessed as: ${result.fraudRisk}`,
          });
        } catch (error) {
          console.error('Document verification failed:', error);
          toast({
            variant: 'destructive',
            title: 'Verification Failed',
            description: 'The AI could not analyze the document.',
          });
        } finally {
          setIsVerifying(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    if (!verificationResult) {
      toast({
        variant: 'destructive',
        title: 'Document Required',
        description: 'Please upload and verify a document before submitting.',
      });
      setIsSubmitting(false);
      return;
    }
    // In a real app, you would send this data to your backend API
    // to create a new land listing record in MongoDB.
    console.log({
      listingDetails: values,
      documentAnalysis: verificationResult,
    });

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: 'Listing Submitted!',
      description:
        'Your new land listing has been submitted for admin approval.',
    });
    form.reset();
    setDocumentFile(null);
    setVerificationResult(null);
    setDocumentDataUri(null);
    setIsSubmitting(false);
  }

  const getRiskVariant = (
    risk: 'Low' | 'Medium' | 'High' | undefined
  ): 'default' | 'destructive' | 'warning' => {
    if (risk === 'High') return 'destructive';
    if (risk === 'Medium') return 'warning';
    return 'default';
  };

  return (
    <div className="container mx-auto max-w-4xl">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Create a New Land Listing</CardTitle>
              <CardDescription>
                Fill in the details of your property. All new listings require document verification before they go live.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Listing Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Prime 10 Acre Farmland" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>State</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="district"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>District</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Pune" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
                <FormField
                control={form.control}
                name="village"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Village / City</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Hinjewadi" {...field} />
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
                        <SelectItem value="Commercial">Commercial</SelectItem>
                        <SelectItem value="Mixed-Use">Mixed-Use</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price (INR)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="area"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Area (Acres)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Document Verification</CardTitle>
              <CardDescription>
                Upload a primary document like a 7/12 Extract or Title Deed. Our AI will perform an initial analysis.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="document">Upload Document (PDF/JPG/PNG)</Label>
                    <Input id="document" type="file" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" />
                </div>
                
                {isVerifying && (
                    <div className="mt-4 flex items-center text-muted-foreground">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                        <span>AI is analyzing your document...</span>
                    </div>
                )}

                {verificationResult && (
                    <Alert variant={getRiskVariant(verificationResult.fraudRisk)} className="mt-4">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>AI Analysis Complete: {verificationResult.fraudRisk} Risk</AlertTitle>
                        <AlertDescription>
                            {verificationResult.analysisSummary}
                        </AlertDescription>
                    </Alert>
                )}

            </CardContent>
             <CardFooter>
              <Button type="submit" disabled={isSubmitting || isVerifying}>
                {(isSubmitting) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Submitting for Approval...' : 'Submit Listing'}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
