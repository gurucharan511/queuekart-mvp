export interface ParsedItem {
  name: string;
  quantity: string;
  unit?: string;
  confidence: number;
}

export async function parseWhatsAppMessage(message: string): Promise<ParsedItem[]> {
  // Mock AI parsing logic
  console.log('Parsing message:', message);
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Simple rule-based extraction for the demo
  const items: ParsedItem[] = [];
  if (message.toLowerCase().includes('rice')) {
    items.push({ name: 'Ponni Rice', quantity: '5', unit: 'kg', confidence: 0.95 });
  }
  if (message.toLowerCase().includes('milk')) {
    items.push({ name: 'Aavin Milk', quantity: '2', unit: 'pkts', confidence: 0.98 });
  }
  if (message.toLowerCase().includes('oil')) {
    items.push({ name: 'Gold Winner Oil', quantity: '1', unit: 'L', confidence: 0.92 });
  }
  if (message.toLowerCase().includes('dal')) {
    items.push({ name: 'Toor Dal', quantity: '1', unit: 'kg', confidence: 0.85 });
  }

  return items;
}
