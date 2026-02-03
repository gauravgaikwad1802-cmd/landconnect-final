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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { LandListing } from '@/lib/types';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

interface MakeOfferModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  listing: LandListing;
}

export function MakeOfferModal({
  isOpen,
  onOpenChange,
  listing,
}: MakeOfferModalProps) {
  const [offerAmount, setOfferAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (!offerAmount || Number(offerAmount) <= 0) {
      toast({
        variant: 'destructive',
        title: 'Invalid Offer',
        description: 'Please enter a valid offer amount.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/offers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          landId: listing.id,
          offerAmount: Number(offerAmount),
          message,
          ownerId: listing.owner.id,
        }),
      });

      if (!response.ok) throw new Error('Failed to submit');

      toast({
        title: 'Offer Submitted!',
        description: `Your offer of ₹${Number(offerAmount).toLocaleString('en-IN')} has been sent to ${listing.owner.name}.`,
      });
      onOpenChange(false);
      setOfferAmount('');
      setMessage('');
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: 'There was an error sending your offer. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Make an Offer</DialogTitle>
          <DialogDescription>
            Submit your offer for "{listing.title}". The owner will be notified.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="listing-price" className="text-right">
              Listing Price
            </Label>
            <Input
              id="listing-price"
              value={`₹${listing.price.toLocaleString('en-IN')}`}
              disabled
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="offer-amount" className="text-right">
              Your Offer (₹)
            </Label>
            <Input
              id="offer-amount"
              type="number"
              value={offerAmount}
              onChange={(e) => setOfferAmount(e.target.value)}
              className="col-span-3"
              placeholder="e.g., 4200000"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="message" className="text-right">
              Message
            </Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="col-span-3"
              placeholder="Optional: Add a message for the owner."
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit" onClick={handleSubmit} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Submit Offer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
