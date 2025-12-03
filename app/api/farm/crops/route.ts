import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  // TODO: Connect to DB
  return NextResponse.json({
    crops: [
      { id: 1, name: 'Tomato', area: 'Field 1', status: 'Growing' },
      { id: 2, name: 'Lettuce', area: 'Greenhouse', status: 'Harvested' }
    ]
  });
} 