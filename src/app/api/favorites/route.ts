import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { landId, userId } = body;

    if (!landId || !userId) {
      return NextResponse.json({ error: 'Land ID and User ID are required' }, { status: 400 });
    }

    // Simulate saving to a "Favorites" collection in MongoDB
    console.log(`Land ${landId} favorited by user ${userId}`);

    return NextResponse.json({ 
      success: true, 
      message: 'Property added to favorites' 
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update favorites' }, { status: 500 });
  }
}
