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
  const page = pdfDoc.addPage();
  const { width, height } = page.getSize();

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let y = height - 50;

  // Header
  page.drawText('LandConnect - Official Land Report', {
    x: 50,
    y,
    font: boldFont,
    size: 24,
    color: rgb(0.219, 0.556, 0.235), // Primary green color from your theme
  });
  y -= 30;

  page.drawLine({
    start: { x: 50, y: y },
    end: { x: width - 50, y: y },
    thickness: 1,
    color: rgb(0.8, 0.8, 0.8),
  });
  y -= 30;

  // Listing Title
  page.drawText(listing.title, {
    x: 50,
    y,
    font: boldFont,
    size: 18,
  });
  y -= 25;
  page.drawText(`${listing.village}, ${listing.district}, ${listing.state}`, {
    x: 50,
    y,
    font,
    size: 14,
    color: rgb(0.4, 0.4, 0.4),
  });
  y -= 40;

  // Helper to draw detail rows
  const drawDetail = (label: string, value: string) => {
    if (y < 80) { // Add new page if content gets too low
      page.addPage();
      y = height - 50;
    }
    page.drawText(`${label}:`, { x: 70, y, font, size: 12 });
    page.drawText(value, { x: 250, y, font: boldFont, size: 12 });
    y -= 20;
  };

  // Main Details Section
   page.drawText('Property Details', { x: 50, y, font: boldFont, size: 16 });
   y -= 25;
   drawDetail('Listing ID', listing.id);
   drawDetail('Price', `₹${listing.price.toLocaleString('en-IN')}`);
   drawDetail('Area', `${listing.area} acres`);
   drawDetail('Purpose', listing.purpose);
   drawDetail('Verified Listing', listing.verified ? 'Yes' : 'No');
   y -= 20;

  // Land Intelligence Data
  page.drawText('Land Intelligence Data', {
    x: 50,
    y,
    font: boldFont,
    size: 16,
  });
  y -= 25;
  
  drawDetail('Soil Fertility Score', `${listing.soilFertility}/100`);
  drawDetail('Soil pH', `${listing.soilPH}`);
  drawDetail('Water Availability Index', `${listing.waterAvailability}`);
  drawDetail('Sustainability Score', `${listing.sustainabilityScore}/100`);
  y-=20;
  
  // Owner Details
  page.drawText('Owner Information', { x: 50, y, font: boldFont, size: 16 });
  y -= 25;
  drawDetail('Owner Name', listing.owner.name);
  drawDetail('Contact', listing.owner.email);
  
  // Footer
   const footerY = 50;
  page.drawLine({
    start: { x: 50, y: footerY },
    end: { x: width - 50, y: footerY },
    thickness: 0.5,
    color: rgb(0.8, 0.8, 0.8),
  });

  const generatedDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  page.drawText(`Report generated on: ${generatedDate}`, {
    x: 50,
    y: footerY - 20,
    font,
    size: 10,
    color: rgb(0.5, 0.5, 0.5),
  });
  page.drawText(`www.landconnect.dev`, {
    x: width - 150,
    y: footerY - 20,
    font,
    size: 10,
    color: rgb(0.5, 0.5, 0.5),
  });


  // Serialize the PDFDocument to bytes
  const pdfBytes = await pdfDoc.save();

  // Return the PDF as a response
  return new Response(pdfBytes, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="LandConnect-Report-${listing.id}.pdf"`,
    },
  });
}
