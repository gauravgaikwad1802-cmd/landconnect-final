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
import { Card } from '@/components/ui/card';
import { LandListing, LandDocument } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Check, Shield, TriangleAlert, X, Eye, FileText, Download, ShieldCheck, AlertCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ReviewDocumentModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  listing: LandListing | null;
  onDocStatusChange: (listingId: string, docId: string, status: 'Approved' | 'Rejected') => void;
}

export function ReviewDocumentModal({
  isOpen,
  onOpenChange,
  listing,
  onDocStatusChange,
}: ReviewDocumentModalProps) {
  if (!listing) return null;

  const mandatoryTypes = ['7/12 Extract', '8A Extract', 'Sale Deed'];
  
  const getRiskBadge = (risk?: string) => {
    switch (risk) {
      case 'Low':
        return <Badge className="bg-green-600 h-4 text-[10px] px-1">Low Risk ✅</Badge>;
      case 'Medium':
        return <Badge variant="secondary" className="bg-yellow-500 text-black h-4 text-[10px] px-1">Medium Risk ⚠️</Badge>;
      case 'High':
        return <Badge variant="destructive" className="h-4 text-[10px] px-1">High Risk ❌</Badge>;
      default:
        return <Badge variant="outline" className="h-4 text-[10px] px-1">No AI Score</Badge>;
    }
  };

  const getStatusBadge = (status: LandDocument['status']) => {
    switch (status) {
      case 'Approved': return <Badge variant="default" className="bg-green-600 h-5"><Check className="mr-1 h-3 w-3"/> Approved</Badge>;
      case 'Rejected': return <Badge variant="destructive" className="h-5"><X className="mr-1 h-3 w-3"/> Rejected</Badge>;
      default: return <Badge variant="secondary" className="h-5">Pending</Badge>;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-2 border-b">
          <div className="flex justify-between items-start">
            <div>
              <DialogTitle className="text-xl">Document Review: {listing.title}</DialogTitle>
              <DialogDescription>
                Manual verification of uploaded government and legal records.
              </DialogDescription>
            </div>
            {listing.verified && (
              <Badge className="bg-green-600 flex items-center gap-1 py-1 px-3">
                <ShieldCheck className="h-4 w-4" /> GOVERNMENT VERIFIED
              </Badge>
            )}
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-hidden grid md:grid-cols-2">
          {/* Document List */}
          <ScrollArea className="border-r h-full">
            <div className="p-6 space-y-6">
              <h3 className="font-bold text-sm uppercase text-muted-foreground tracking-wider">Property Documents ({listing.documents?.length || 0})</h3>
              
              <div className="space-y-4">
                {listing.documents?.map(doc => (
                  <Card key={doc.id} className={`p-4 border-2 transition-colors ${doc.status === 'Approved' ? 'border-green-100 bg-green-50/30' : doc.status === 'Rejected' ? 'border-red-100 bg-red-50/30' : 'border-border'}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm">{doc.type}</h4>
                          {mandatoryTypes.includes(doc.type) && (
                            <Badge variant="outline" className="text-[9px] h-4 border-blue-200 text-blue-700 bg-blue-50 px-1 uppercase">Mandatory</Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground font-mono mt-1">{doc.name}</p>
                      </div>
                      {getRiskBadge(doc.fraudScore || doc.analysis?.fraudRisk)}
                    </div>

                    <div className="flex items-center gap-2 mt-4">
                      {doc.status === 'Pending' ? (
                        <>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 h-8 flex-1" onClick={() => onDocStatusChange(listing.id, doc.id, 'Approved')}>
                            <Check className="mr-1 h-3 w-3" /> Approve
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 h-8 flex-1" onClick={() => onDocStatusChange(listing.id, doc.id, 'Rejected')}>
                            <X className="mr-1 h-3 w-3" /> Reject
                          </Button>
                        </>
                      ) : (
                        <div className="flex items-center justify-between w-full">
                          {getStatusBadge(doc.status)}
                          <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground" onClick={() => onDocStatusChange(listing.id, doc.id, 'Pending')}>
                            Reset Decision
                          </Button>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </ScrollArea>

          {/* AI Analysis & Summary Sidebar */}
          <div className="bg-muted/30 p-6 space-y-6 overflow-y-auto">
            <h3 className="font-bold text-sm uppercase text-muted-foreground tracking-wider">Compliance Summary</h3>
            
            <Card className="p-4 space-y-4">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-muted-foreground uppercase">Required for Verification</p>
                {mandatoryTypes.map(type => {
                  const doc = listing.documents?.find(d => d.type === type);
                  const isApproved = doc?.status === 'Approved';
                  return (
                    <div key={type} className="flex items-center justify-between text-sm">
                      <span className={isApproved ? 'font-medium' : 'text-muted-foreground'}>{type}</span>
                      {isApproved ? <Check className="text-green-600 h-4 w-4" /> : <AlertCircle className="text-muted-foreground h-4 w-4" />}
                    </div>
                  );
                })}
              </div>
              <Separator />
              <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
                <p className="text-[11px] text-blue-800 leading-relaxed">
                  <strong>Verification Policy:</strong> A property is only marked as "Government Verified" when all mandatory ownership records (7/12, 8A, Sale Deed) are Approved.
                </p>
              </div>
            </Card>

            <div className="space-y-2">
              <h4 className="text-sm font-bold">Quick Preview</h4>
              <div className="aspect-[3/4] bg-white border rounded-md shadow-inner flex items-center justify-center text-muted-foreground">
                <div className="text-center p-8">
                  <FileText className="h-12 w-12 mx-auto mb-2 opacity-20" />
                  <p className="text-xs italic">Select a document from the left list to load the secure cloud viewer and review the official seals.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="p-4 border-t bg-muted/10">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Close Review Panel</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}