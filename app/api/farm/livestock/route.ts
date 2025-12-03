import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  // TODO: Connect to DB
  return NextResponse.json({
    livestock: [
      { id: 1, type: 'Cow', name: 'Bessie', status: 'Healthy' },
      { id: 2, type: 'Chicken', name: 'Clucky', status: 'Laying' }
    ]
  });
} 