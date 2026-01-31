'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { LandListing } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Check, Shield, TriangleAlert, X } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface ReviewDocumentModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  listing: LandListing | null;
  onApprove: (listingId: string) => void;
  onReject: (listingId: string) => void;
}

export function ReviewDocumentModal({
  isOpen,
  onOpenChange,
  listing,
  onApprove,
  onReject,
}: ReviewDocumentModalProps) {
  if (!listing || !listing.documentAnalysis) {
    return null;
  }

  const { documentAnalysis: analysis, id: listingId } = listing;

  const getRiskBadge = (risk: 'Low' | 'Medium' | 'High') => {
    switch (risk) {
      case 'Low':
        return (
          <Badge variant="default" className="bg-green-600 hover:bg-green-700">
            <Shield className="mr-1 h-3 w-3" />
            Low Risk
          </Badge>
        );
      case 'Medium':
        return (
          <Badge variant="secondary" className="bg-yellow-500 text-black hover:bg-yellow-600">
            <TriangleAlert className="mr-1 h-3 w-3" />
            Medium Risk
          </Badge>
        );
      case 'High':
        return (
          <Badge variant="destructive">
            <TriangleAlert className="mr-1 h-3 w-3" />
            High Risk
          </Badge>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>AI Document Verification Report</DialogTitle>
          <DialogDescription>
            AI analysis for "{listing.title}". Review the findings before approving or rejecting.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">AI Fraud Risk</span>
            {getRiskBadge(analysis.fraudRisk)}
          </div>
          <Separator />
          <div>
            <h4 className="font-semibold mb-2">AI Summary</h4>
            <blockquote className="border-l-2 pl-4 italic text-muted-foreground">
              "{analysis.analysisSummary}"
            </blockquote>
          </div>
           <div>
            <h4 className="font-semibold mb-2">Extracted Details (OCR)</h4>
            <p className="p-3 bg-muted rounded-md text-xs whitespace-pre-wrap font-mono">
              {analysis.extractedText}
            </p>
          </div>
           <div className="grid grid-cols-2 gap-4">
             <div className="flex justify-between items-center bg-muted/50 p-2 rounded-md">
                <span className="font-medium">Valid Format</span>
                {analysis.isFormatValid ? <Check className="h-5 w-5 text-green-600"/> : <X className="h-5 w-5 text-red-600"/> }
             </div>
              <div className="flex justify-between items-center bg-muted/50 p-2 rounded-md">
                <span className="font-medium">QR Code Detected</span>
                {analysis.hasQrCode ? <Check className="h-5 w-5 text-green-600"/> : <X className="h-5 w-5 text-red-600"/> }
             </div>
           </div>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              onReject(listingId);
              onOpenChange(false);
            }}
            className="text-red-600 border-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <X className="mr-2 h-4 w-4" /> Reject Listing
          </Button>
          <Button
            type="submit"
            onClick={() => {
              onApprove(listingId);
              onOpenChange(false);
            }}
             className="text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700"
             variant="outline"
          >
            <Check className="mr-2 h-4 w-4" /> Approve Listing
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
