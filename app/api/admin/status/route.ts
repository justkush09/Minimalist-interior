import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { type, id, status } = await req.json();

    if (!type || !id || !status) {
      return NextResponse.json({ success: false, error: 'Type, ID, and status are required' }, { status: 400 });
    }

    if (type === 'lead') {
      const updated = await prisma.lead.update({
        where: { id },
        data: { status, lastContacted: new Date() },
      });
      return NextResponse.json({ success: true, lead: updated });
    } else if (type === 'consultation') {
      const updated = await prisma.consultation.update({
        where: { id },
        data: { status },
      });
      return NextResponse.json({ success: true, consultation: updated });
    } else {
      return NextResponse.json({ success: false, error: 'Invalid entity type' }, { status: 400 });
    }
  } catch (error) {
    console.error('Error updating status:', error);
    return NextResponse.json({ success: false, error: 'Failed to update status' }, { status: 500 });
  }
}
