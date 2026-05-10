import { ParsedItem } from './parser';

export async function processSlipImage(image: Blob): Promise<ParsedItem[]> {
  // Mock OCR logic
  console.log('Processing slip image...');
  await new Promise(resolve => setTimeout(resolve, 2500));

  return [
    { name: 'Sugar', quantity: '2', unit: 'kg', confidence: 0.88 },
    { name: 'Tea Dust', quantity: '500', unit: 'g', confidence: 0.82 },
    { name: 'Soap Bar', quantity: '3', unit: 'pcs', confidence: 0.95 },
    { name: 'Salt', quantity: '1', unit: 'pkt', confidence: 0.90 },
  ];
}
