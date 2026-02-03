import { NextResponse } from 'next/server';
import { predictCropSuitability } from '@/ai/flows/ai-crop-advisor';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await predictCropSuitability(body);
    return NextResponse.json(result);
  } catch (error) {
    console.error('AI Crop Advisor Error:', error);
    return NextResponse.json({ error: 'Failed to generate crop advice' }, { status: 500 });
  }
}
