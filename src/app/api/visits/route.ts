import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { landId, visitDate, buyerId, ownerId } = body;

    if (!landId || !visitDate) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newVisit = {
      id: `vst-${Date.now()}`,
      landId,
      visitDate,
      buyerId: buyerId || 'user-buyer-1',
      ownerId: ownerId || 'user-1',
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    // In a real app, save to MongoDB:
    // await SiteVisitModel.create(newVisit);

    return NextResponse.json({ success: true, visit: newVisit }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to request visit' }, { status: 500 });
  }
}
