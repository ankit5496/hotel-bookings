// src/utils/pdfGenerator.js
// Install: npm install jspdf

import { jsPDF } from 'jspdf';

export function generateQuotePdf(quote) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  
  // Colors
  const primaryColor = [41, 98, 255];
  const darkGray = [51, 51, 51];
  const lightGray = [128, 128, 128];
  
  let yPos = 20;
  
  // Header
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, pageWidth, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('BOOKING QUOTE', 20, 25);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Quote #: ${quote.quoteNumber}`, pageWidth - 20, 20, { align: 'right' });
  doc.text(`Date: ${quote.quoteDate}`, pageWidth - 20, 28, { align: 'right' });
  
  yPos = 55;
  
  // Guest Information Section
  doc.setTextColor(...darkGray);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('GUEST INFORMATION', 20, yPos);
  
  yPos += 8;
  doc.setDrawColor(200, 200, 200);
  doc.line(20, yPos, pageWidth - 20, yPos);
  
  yPos += 10;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...lightGray);
  doc.text('Name:', 20, yPos);
  doc.setTextColor(...darkGray);
  doc.text(quote.guestName || 'N/A', 60, yPos);
  
  yPos += 7;
  doc.setTextColor(...lightGray);
  doc.text('Email:', 20, yPos);
  doc.setTextColor(...darkGray);
  doc.text(quote.guestEmail || 'N/A', 60, yPos);
  
  yPos += 7;
  doc.setTextColor(...lightGray);
  doc.text('Phone:', 20, yPos);
  doc.setTextColor(...darkGray);
  doc.text(quote.guestPhone || 'N/A', 60, yPos);
  
  yPos += 15;
  
  // Booking Details Section
  doc.setTextColor(...darkGray);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('BOOKING DETAILS', 20, yPos);
  
  yPos += 8;
  doc.line(20, yPos, pageWidth - 20, yPos);
  
  yPos += 10;
  const details = [
    ['Region', quote.region],
    ['Property', quote.property],
    ['Address', quote.propertyAddress],
    ['Room Type', quote.room],
    ['Meal Plan', quote.mealPlan],
    ['Check-In', quote.checkIn],
    ['Check-Out', quote.checkOut],
    ['Number of Nights', quote.nights.toString()]
  ];
  
  doc.setFontSize(10);
  details.forEach(([label, value]) => {
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...lightGray);
    doc.text(`${label}:`, 20, yPos);
    doc.setTextColor(...darkGray);
    doc.text(value || 'N/A', 80, yPos);
    yPos += 7;
  });
  
  yPos += 10;
  
  // Price Breakdown Section
  doc.setTextColor(...darkGray);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('PRICE BREAKDOWN', 20, yPos);
  
  yPos += 8;
  doc.line(20, yPos, pageWidth - 20, yPos);
  
  yPos += 10;
  
  // Price table
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  
  const priceItems = [
    {
      desc: `Room Charges (₹${quote.roomPrice.toLocaleString()} × ${quote.nights} nights)`,
      amount: quote.roomTotal
    },
    {
      desc: `Meal Plan (₹${quote.mealPrice.toLocaleString()} × ${quote.nights} nights)`,
      amount: quote.mealTotal
    }
  ];
  
  priceItems.forEach(item => {
    doc.setTextColor(...darkGray);
    doc.text(item.desc, 20, yPos);
    doc.text(`₹${item.amount.toLocaleString()}`, pageWidth - 20, yPos, { align: 'right' });
    yPos += 8;
  });
  
  // Subtotal
  yPos += 2;
  doc.setDrawColor(200, 200, 200);
  doc.line(120, yPos, pageWidth - 20, yPos);
  yPos += 8;
  
  doc.setTextColor(...lightGray);
  doc.text('Subtotal:', 120, yPos);
  doc.setTextColor(...darkGray);
  doc.text(`₹${quote.subtotal.toLocaleString()}`, pageWidth - 20, yPos, { align: 'right' });
  
  yPos += 8;
  doc.setTextColor(...lightGray);
  doc.text('GST (18%):', 120, yPos);
  doc.setTextColor(...darkGray);
  doc.text(`₹${quote.tax.toLocaleString()}`, pageWidth - 20, yPos, { align: 'right' });
  
  // Total
  yPos += 5;
  doc.setFillColor(240, 240, 240);
  doc.rect(115, yPos, pageWidth - 135, 12, 'F');
  yPos += 9;
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...primaryColor);
  doc.text('TOTAL:', 120, yPos);
  doc.text(`₹${quote.total.toLocaleString()}`, pageWidth - 20, yPos, { align: 'right' });
  
  yPos += 25;
  
  // Terms & Conditions
  doc.setTextColor(...darkGray);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('TERMS & CONDITIONS', 20, yPos);
  
  yPos += 8;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...lightGray);
  
  const terms = [
    '• This quote is valid for 7 days from the date of issue.',
    '• Check-in time: 2:00 PM | Check-out time: 12:00 PM',
    '• Cancellation policy applies as per hotel terms.',
    '• Government taxes are subject to change without prior notice.',
    '• Early check-in and late check-out subject to availability.'
  ];
  
  terms.forEach(term => {
    doc.text(term, 20, yPos);
    yPos += 5;
  });
  
  // Footer
  const footerY = doc.internal.pageSize.height - 20;
  doc.setFillColor(...primaryColor);
  doc.rect(0, footerY - 5, pageWidth, 25, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text('Thank you for choosing us! For queries, contact reservations@hotel.com', pageWidth / 2, footerY + 5, { align: 'center' });
  
  return doc;
}

export function downloadQuotePdf(quote) {
  const doc = generateQuotePdf(quote);
  doc.save(`Quote_${quote.quoteNumber}.pdf`);
}

export function getQuotePdfBlob(quote) {
  const doc = generateQuotePdf(quote);
  return doc.output('blob');
}

export default {
  generateQuotePdf,
  downloadQuotePdf,
  getQuotePdfBlob
};