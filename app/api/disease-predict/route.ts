import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  // TODO: Integrate with ML model
  return NextResponse.json({
    diagnosis: 'Powdery mildew',
    treatment: 'Apply neem oil spray and remove affected leaves. Ensure good air circulation.'
  });
} 