import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { landId, userId } = body;

    if (!landId) {
      return NextResponse.json({ error: 'Land ID is required' }, { status: 400 });
    }

    // Simulate saving favorite
    console.log(`Land ${landId} added to favorites for user ${userId}`);

    return NextResponse.json({ success: true, message: 'Added to favorites' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update favorites' }, { status: 500 });
  }
}
