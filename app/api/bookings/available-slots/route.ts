import { NextResponse } from 'next/server';
import { generateUpcomingAvailableSlots } from '@/lib/google-calendar';

export async function GET() {
  try {
    const calendarDays = generateUpcomingAvailableSlots(7);
    return NextResponse.json({ success: true, days: calendarDays });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch calendar slots' }, { status: 500 });
  }
}
