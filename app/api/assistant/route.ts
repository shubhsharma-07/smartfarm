import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  // TODO: Integrate with OpenAI or local NLP model
  return NextResponse.json({
    response: 'Hello! How can I help you with your farm today?'
  });
} 