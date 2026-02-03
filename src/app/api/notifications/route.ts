import { NextResponse } from 'next/server';
import { notifications } from '@/lib/data';

export async function GET() {
  return NextResponse.json(notifications);
}

export async function PATCH(request: Request) {
  try {
    const { id } = await request.json();
    console.log(`Notification ${id} marked as read`);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}
