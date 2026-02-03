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
import { Loader2, FileUp, FileCheck, AlertTriangle, Plus, Trash2, ShieldCheck } from 'lucide-react';
import {
  verifyDocument,
  DocumentVerificationOutput,
} from '@/ai/flows/ai-document-verifier';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { DocumentType } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

const documentTypes: DocumentType[] = [
  '7/12 Extract', '8A Extract', 'Property Card', 'Sale Deed', 'Mutation Certificate',
  'Encumbrance Certificate', 'Survey Map', 'Land Measurement Report',
  'Soil Health Card', 'Water Availability Report', 'Environmental Clearance',
  'NA Order', 'Gram Panchayat NOC'
];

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

interface UploadedDoc {
  id: string;
  type: DocumentType;
  fileName: string;
  analysis?: DocumentVerificationOutput;
}

export default function AddListingPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [uploadedDocs, setUploadedDocs] = useState<UploadedDoc[]>([]);
  const [selectedDocType, setSelectedDocType] = useState<DocumentType>('7/12 Extract');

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

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsVerifying(true);
      
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUri = e.target?.result as string;
        try {
          const result = await verifyDocument({ documentDataUri: dataUri });
          const newDoc: UploadedDoc = {
            id: Math.random().toString(36).substring(7),
            type: selectedDocType,
            fileName: file.name,
            analysis: result
          };
          setUploadedDocs(prev => [...prev, newDoc]);
          toast({
            title: `${selectedDocType} Uploaded`,
            description: `AI Analysis: ${result.fraudRisk} Risk Detected.`,
          });
        } catch (error) {
          toast({
            variant: 'destructive',
            title: 'Verification Failed',
            description: 'The AI could not analyze the document.',
          });
        } finally {
          setIsVerifying(false);
          event.target.value = ''; // Reset input
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const removeDoc = (id: string) => {
    setUploadedDocs(prev => prev.filter(d => d.id !== id));
  };

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    
    const hasRequired = ['7/12 Extract', '8A Extract', 'Sale Deed'].every(type => 
      uploadedDocs.some(doc => doc.type === type)
    );

    if (!hasRequired) {
      toast({
        variant: 'destructive',
        title: 'Missing Required Documents',
        description: 'Please upload 7/12 Extract, 8A Extract, and Sale Deed for verification.',
      });
      setIsSubmitting(false);
      return;
    }

    // Simulation
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: 'Listing Submitted!',
      description: 'Your listing and documents have been sent for admin verification.',
    });
    form.reset();
    setUploadedDocs([]);
    setIsSubmitting(false);
  }

  return (
    <div className="container mx-auto max-w-5xl py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Listing Details</CardTitle>
                  <CardDescription>Basic information about your property.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Title</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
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
                        <FormControl><Input type="number" {...field} /></FormControl>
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
                        <FormControl><Input type="number" {...field} /></FormControl>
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
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="village"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Village</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Verification Documents</CardTitle>
                  <CardDescription>
                    Upload mandatory documents (7/12, 8A, Sale Deed) to get the Verified badge.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex gap-4 items-end bg-muted/30 p-4 rounded-lg">
                    <div className="flex-1 space-y-2">
                      <Label>Document Type</Label>
                      <Select value={selectedDocType} onValueChange={(v) => setSelectedDocType(v as DocumentType)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {documentTypes.map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex-1 space-y-2">
                      <Label htmlFor="doc-upload">Upload File</Label>
                      <Input 
                        id="doc-upload" 
                        type="file" 
                        onChange={handleFileChange} 
                        disabled={isVerifying}
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold flex items-center gap-2">
                      <FileCheck className="h-4 w-4" /> Uploaded Documents ({uploadedDocs.length})
                    </h4>
                    {uploadedDocs.length === 0 ? (
                      <p className="text-sm text-muted-foreground italic border border-dashed p-4 rounded-md text-center">
                        No documents uploaded yet.
                      </p>
                    ) : (
                      <div className="grid gap-2">
                        {uploadedDocs.map(doc => (
                          <div key={doc.id} className="flex items-center justify-between p-3 border rounded-md bg-background group">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">{doc.type}</span>
                                <Badge variant={doc.analysis?.fraudScore === 'High' ? 'destructive' : 'secondary'} className="text-[10px] px-1 h-4">
                                  AI: {doc.analysis?.fraudRisk || 'Analyzing...'}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground">{doc.fileName}</p>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => removeDoc(doc.id)} className="opacity-0 group-hover:opacity-100 text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full" disabled={isSubmitting || isVerifying}>
                    {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
                    Submit for Verification
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </Form>
        </div>

        <div className="space-y-6">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-sm">Mandatory Checklist</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { type: '7/12 Extract', label: '7/12 Extract (Satbara)' },
                { type: '8A Extract', label: '8A Extract' },
                { type: 'Sale Deed', label: 'Sale Deed / Title Deed' }
              ].map(item => {
                const isUploaded = uploadedDocs.some(d => d.type === item.type);
                return (
                  <div key={item.type} className="flex items-center gap-2 text-sm">
                    <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${isUploaded ? 'bg-green-500 border-green-600 text-white' : 'bg-muted'}`}>
                      {isUploaded && <FileCheck className="h-2 w-2" />}
                    </div>
                    <span className={isUploaded ? 'font-medium' : 'text-muted-foreground'}>{item.label}</span>
                  </div>
                );
              })}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Verification Roadmap</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-4">
              <div className="flex gap-3">
                <div className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">1</div>
                <p>Owner uploads mandatory and supporting documents.</p>
              </div>
              <div className="flex gap-3">
                <div className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">2</div>
                <p>AI performs multi-modal OCR and fraud analysis on each file.</p>
              </div>
              <div className="flex gap-3">
                <div className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">3</div>
                <p>Platform admin reviews the group of documents manually.</p>
              </div>
              <div className="flex gap-3">
                <div className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">4</div>
                <p>Listing receives "Government Verified" badge if core records are clean.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
