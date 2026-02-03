import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { landId, visitDate, ownerId, buyerId } = body;

    if (!landId || !visitDate || !ownerId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newVisit = {
      id: `vst-${Date.now()}`,
      landId,
      visitDate,
      buyerId: buyerId || 'user-buyer-1',
      ownerId,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    console.log('Site Visit Requested:', newVisit);

    return NextResponse.json({ 
      success: true, 
      message: 'Visit requested successfully',
      visit: newVisit 
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to request visit' }, { status: 500 });
  }
}
