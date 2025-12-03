import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  // TODO: Integrate with weather API
  return NextResponse.json({
    location: 'Farmville',
    forecast: [
      { hour: '08:00', temp: 18, condition: 'Sunny' },
      { hour: '12:00', temp: 22, condition: 'Partly Cloudy' }
    ]
  });
} 