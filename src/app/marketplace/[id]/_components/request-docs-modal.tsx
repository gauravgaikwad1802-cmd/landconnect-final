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
import { useToast } from '@/hooks/use-toast';
import { FileText, ShieldCheck } from 'lucide-react';

interface RequestDocsModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  listing: LandListing;
}

export function RequestDocsModal({
  isOpen,
  onOpenChange,
  listing,
}: RequestDocsModalProps) {
  const { toast } = useToast();

  const handleSubmit = () => {
    // Here you would typically call an API to request documents
    console.log({
      landId: listing.id,
    });

    toast({
      title: 'Request Sent!',
      description: `Your request to view documents for "${listing.title}" has been sent.`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Request Secure Documents</DialogTitle>
          <DialogDescription>
            You are requesting access to view the private verification documents for this property. The owner will need to approve your request.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
            <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center"><ShieldCheck className="h-4 w-4 mr-2 text-primary" />Owner Identity Proof</li>
                <li className="flex items-center"><FileText className="h-4 w-4 mr-2 text-primary" />Government Land Record</li>
                <li className="flex items-center"><FileText className="h-4 w-4 mr-2 text-primary" />Official Title Deed</li>
                 {listing.documents?.some(d => d.type === 'Soil Report') && <li className="flex items-center"><FileText className="h-4 w-4 mr-2 text-primary" />Detailed Soil Report</li>}
            </ul>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit" onClick={handleSubmit}>
            Confirm Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
