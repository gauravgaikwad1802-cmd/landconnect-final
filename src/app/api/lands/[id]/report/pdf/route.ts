import { NextResponse } from 'next/server';
import { landListings } from '@/lib/data';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const listing = landListings.find((l) => l.id === id);

  if (!listing) {
    return new NextResponse('Listing not found', { status: 404 });
  }

  // Create a new PDFDocument
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 800]);
  const { width, height } = page.getSize();

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let y = height - 60;

  // Header Section
  page.drawRectangle({
    x: 0,
    y: height - 100,
    width: width,
    height: 100,
    color: rgb(0.22, 0.55, 0.24), // Primary Green
  });

  page.drawText('OFFICIAL LAND INTELLIGENCE REPORT', {
    x: 50,
    y: height - 50,
    font: boldFont,
    size: 20,
    color: rgb(1, 1, 1),
  });

  page.drawText('LandConnect Verified Marketplace', {
    x: 50,
    y: height - 75,
    font: font,
    size: 12,
    color: rgb(0.9, 0.9, 0.9),
  });

  y = height - 140;

  // Property Identification
  page.drawText('PROPERTY IDENTIFICATION', { x: 50, y, font: boldFont, size: 14, color: rgb(0.2, 0.2, 0.2) });
  y -= 25;
  
  const drawRow = (label: string, value: string, currentY: number) => {
    page.drawText(label, { x: 50, y: currentY, font: font, size: 11, color: rgb(0.4, 0.4, 0.4) });
    page.drawText(value, { x: 220, y: currentY, font: boldFont, size: 11 });
    return currentY - 20;
  };

  y = drawRow('Listing Title:', listing.title, y);
  y = drawRow('Listing ID:', listing.id, y);
  y = drawRow('Location:', `${listing.village}, ${listing.district}, ${listing.state}`, y);
  y = drawRow('Owner:', listing.owner.name, y);
  y = drawRow('Price:', `₹${listing.price.toLocaleString('en-IN')}`, y);
  y = drawRow('Area:', `${listing.area} Acres`, y);

  y -= 20;
  page.drawLine({ start: { x: 50, y }, end: { x: width - 50, y }, thickness: 1, color: rgb(0.8, 0.8, 0.8) });
  y -= 30;

  // Scientific Profiling
  page.drawText('SCIENTIFIC PROFILING', { x: 50, y, font: boldFont, size: 14, color: rgb(0.2, 0.2, 0.2) });
  y -= 25;
  y = drawRow('Soil pH:', listing.soilPH.toString(), y);
  y = drawRow('Soil Fertility:', `${listing.soilFertility}/100`, y);
  y = drawRow('Water Availability:', listing.waterAvailability, y);
  y = drawRow('Sustainability Score:', `${listing.sustainabilityScore}/100`, y);

  y -= 20;
  page.drawLine({ start: { x: 50, y }, end: { x: width - 50, y }, thickness: 1, color: rgb(0.8, 0.8, 0.8) });
  y -= 30;

  // Verification & Legal
  page.drawText('VERIFICATION & COMPLIANCE', { x: 50, y, font: boldFont, size: 14, color: rgb(0.2, 0.2, 0.2) });
  y -= 25;
  y = drawRow('Verification Status:', listing.verified ? 'Government Verified ✅' : 'Pending Verification', y);
  
  const docs = listing.documents?.map(d => d.type).join(', ') || 'No documents uploaded';
  page.drawText('Compliance Records:', { x: 50, y, font: font, size: 11, color: rgb(0.4, 0.4, 0.4) });
  page.drawText(docs, { x: 220, y, font: font, size: 10, maxWidth: 300 });
  y -= 40;

  // Footer
  const footerY = 60;
  page.drawRectangle({ x: 0, y: 0, width: width, height: 40, color: rgb(0.95, 0.95, 0.95) });
  
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  
  page.drawText(`Report Generated on: ${dateStr}`, {
    x: 50,
    y: 15,
    font: font,
    size: 10,
    color: rgb(0.5, 0.5, 0.5),
  });

  page.drawText('Valid Document - LandConnect AI Core', {
    x: width - 230,
    y: 15,
    font: boldFont,
    size: 10,
    color: rgb(0.22, 0.55, 0.24),
  });

  // Serialize to bytes
  const pdfBytes = await pdfDoc.save();
  const safeTitle = listing.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();

  return new Response(pdfBytes, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="LandReport_${safeTitle}.pdf"`,
    },
  });
}
