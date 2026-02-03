import { NextResponse } from 'next/server';

// In a real app, this would be a MongoDB collection. 
// For this prototype, we handle the POST request and simulate persistence.
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { landId, offerAmount, message, ownerId, buyerId } = body;

    if (!landId || !offerAmount || !ownerId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newOffer = {
      id: `off-${Date.now()}`,
      landId,
      amount: Number(offerAmount),
      message: message || '',
      buyerId: buyerId || 'user-buyer-1',
      ownerId,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    // Simulation: Log to console as if saved to DB
    console.log('New Offer Created:', newOffer);

    return NextResponse.json({ 
      success: true, 
      message: 'Offer submitted successfully',
      offer: newOffer 
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit offer' }, { status: 500 });
  }
}

export async function GET() {
  // In a real app: return await Offer.find();
  return NextResponse.json({ message: 'Use POST to create an offer' });
}
