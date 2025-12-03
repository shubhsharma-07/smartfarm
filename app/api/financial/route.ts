import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  // TODO: Connect to DB
  return NextResponse.json({
    income: 12000,
    expenses: 8000,
    profit: 4000,
    entries: [
      { id: 1, type: 'Income', amount: 5000, date: '2024-06-01' },
      { id: 2, type: 'Expense', amount: 2000, date: '2024-06-02' }
    ]
  });
} 