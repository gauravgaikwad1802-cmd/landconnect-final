import { NextResponse } from 'next/server';
import { verifyDocument } from '@/ai/flows/ai-document-verifier';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { landId, documentType, fileName, fileDataUri } = body;

    if (!fileDataUri || !documentType) {
      return NextResponse.json({ error: 'Missing required file data' }, { status: 400 });
    }

    // AI Analysis
    const analysis = await verifyDocument({ documentDataUri: fileDataUri });

    // In a real app, you would save to MongoDB/Firestore here
    const newDoc = {
      id: `doc-${Date.now()}`,
      landId,
      type: documentType,
      name: fileName,
      status: 'Pending',
      fraudRisk: analysis.fraudRisk,
      analysis,
      uploadedAt: new Date().toISOString(),
    };

    return NextResponse.json({ 
      success: true, 
      message: 'Document uploaded and analyzed',
      document: newDoc 
    }, { status: 201 });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Failed to upload document' }, { status: 500 });
  }
}
