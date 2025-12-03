import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  // TODO: Connect to DB
  return NextResponse.json({
    inventory: [
      { id: 1, item: 'Tractor', quantity: 2 },
      { id: 2, item: 'Hoe', quantity: 10 }
    ]
  });
} 