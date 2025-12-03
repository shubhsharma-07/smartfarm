import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  // TODO: Connect to DB
  return NextResponse.json({
    tasks: [
      { id: 1, title: 'Water tomatoes', status: 'To Do' },
      { id: 2, title: 'Feed chickens', status: 'In Progress' }
    ]
  });
} 