import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  // TODO: Integrate with real auth provider
  return NextResponse.json({
    user: { id: 1, name: 'Demo User', email: 'demo@smartfarm.com' },
    token: 'mock-jwt-token'
  });
} 