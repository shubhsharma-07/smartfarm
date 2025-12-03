import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  // TODO: Connect to DB
  return NextResponse.json({
    staff: [
      { id: 1, name: 'Alice', role: 'Manager' },
      { id: 2, name: 'Bob', role: 'Worker' }
    ]
  });
} 