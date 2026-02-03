import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { landId, ownerId, buyerId } = body;

    if (!landId || !ownerId) {
      return NextResponse.json({ error: 'Land ID and Owner ID are required' }, { status: 400 });
    }

    const docRequest = {
      id: `drq-${Date.now()}`,
      landId,
      buyerId: buyerId || 'user-buyer-1',
      ownerId,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    console.log('Document Access Requested:', docRequest);

    return NextResponse.json({ 
      success: true, 
      message: 'Document request sent to owner',
      request: docRequest 
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to request documents' }, { status: 500 });
  }
}
