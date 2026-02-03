import { NextResponse } from 'next/server';

// Mock DB for demonstration
const offers: any[] = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { landId, offerAmount, message, buyerId, ownerId } = body;

    if (!landId || !offerAmount) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newOffer = {
      id: `off-${Date.now()}`,
      landId,
      amount: Number(offerAmount),
      message,
      buyerId: buyerId || 'user-buyer-1',
      ownerId: ownerId || 'user-1',
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    offers.push(newOffer);
    
    // In a real app, you would save to MongoDB here:
    // await OfferModel.create(newOffer);

    return NextResponse.json({ success: true, offer: newOffer }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit offer' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json(offers);
}
