import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    return NextResponse.json({
      success: true,
      receivedAt: new Date().toISOString(),
      action: 'n8n_scout_cycle_completed'
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
