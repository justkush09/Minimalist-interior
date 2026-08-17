import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createGoogleCalendarEvent } from '@/lib/google-calendar';
import { notifyConsultationConfirmed } from '@/lib/notifications';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { consultationId, bookingDate, startTime } = body;

    if (!consultationId || !bookingDate || !startTime) {
      return NextResponse.json({ success: false, error: 'Missing booking details' }, { status: 400 });
    }

    const consultation = await prisma.consultation.findUnique({
      where: { id: consultationId },
      include: { payment: true },
    });

    if (!consultation) {
      return NextResponse.json({ success: false, error: 'Consultation record not found' }, { status: 404 });
    }

    // Calculate 60-min end time
    const [timeVal, period] = startTime.split(' ');
    const [hrs, mins] = timeVal.split(':').map(Number);
    let endHrs = hrs + 1;
    let endPeriod = period;
    if (endHrs === 12 && period === 'AM') endPeriod = 'PM';
    if (endHrs > 12) endHrs -= 12;
    const endTime = `${String(endHrs).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${endPeriod}`;

    // 1. Sync with Google Calendar API
    const gcalResult = await createGoogleCalendarEvent({
      summary: `Indian Minimalist Consultation - ${consultation.customerName}`,
      description: `1:1 Home Styling Consultation for ${consultation.customerName} (${consultation.homeType}).`,
      customerEmail: consultation.customerEmail,
      dateStr: bookingDate,
      startTime,
    });

    // 2. Insert or update Booking in DB
    const booking = await prisma.booking.upsert({
      where: { consultationId },
      create: {
        consultationId,
        bookingDate,
        startTime,
        endTime,
        calendarEventId: gcalResult.calendarEventId,
        status: 'CONFIRMED',
      },
      update: {
        bookingDate,
        startTime,
        endTime,
        calendarEventId: gcalResult.calendarEventId,
        status: 'CONFIRMED',
      },
    });

    // 3. Update Consultation Status to BOOKED
    await prisma.consultation.update({
      where: { id: consultationId },
      data: { status: 'BOOKED' },
    });

    // 4. Trigger Email & WhatsApp Automations
    let selectedRoomsArr: string[] = [];
    try {
      selectedRoomsArr = JSON.parse(consultation.selectedRooms);
    } catch (e) {
      selectedRoomsArr = [consultation.selectedRooms];
    }

    notifyConsultationConfirmed({
      customerName: consultation.customerName,
      customerEmail: consultation.customerEmail,
      customerPhone: consultation.customerPhone,
      bookingDate,
      startTime,
      bookingId: booking.id,
      homeType: consultation.homeType,
      selectedRooms: selectedRoomsArr,
      amountPaid: consultation.priceAmount,
    }).catch((err) => console.error('Notification dispatch error:', err));

    return NextResponse.json({
      success: true,
      bookingId: booking.id,
      consultationId,
      bookingDate,
      startTime,
      status: 'BOOKED',
    });
  } catch (error) {
    console.error('Error confirming booking:', error);
    return NextResponse.json({ success: false, error: 'Failed to confirm calendar booking' }, { status: 500 });
  }
}
