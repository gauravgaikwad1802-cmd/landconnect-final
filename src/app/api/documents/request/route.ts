import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { landId, buyerId, ownerId } = body;

    if (!landId) {
      return NextResponse.json({ error: 'Land ID is required' }, { status: 400 });
    }

    const docRequest = {
      id: `drq-${Date.now()}`,
      landId,
      buyerId: buyerId || 'user-buyer-1',
      ownerId: ownerId || 'user-1',
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    // In a real app, save to MongoDB:
    // await DocumentRequestModel.create(docRequest);

    return NextResponse.json({ success: true, request: docRequest }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to request documents' }, { status: 500 });
  }
}
