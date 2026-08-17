import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { notifyNewLeadCaptured } from '@/lib/notifications';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, email, requirement, source } = body;

    if (!name || !phone) {
      return NextResponse.json({ success: false, error: 'Name and phone are required' }, { status: 400 });
    }

    const lead = await prisma.lead.create({
      data: {
        name,
        phone,
        email: email || null,
        requirement: requirement || null,
        source: source || 'Website Inquiry',
        status: 'NEW LEAD',
      },
    });

    // Asynchronously trigger lead email & WhatsApp notifications
    notifyNewLeadCaptured({
      name: lead.name,
      phone: lead.phone,
      email: lead.email || undefined,
      requirement: lead.requirement || undefined,
    }).catch((err) => console.error('Lead notification error:', err));

    return NextResponse.json({ success: true, lead });
  } catch (error) {
    console.error('Error creating lead:', error);
    return NextResponse.json({ success: false, error: 'Failed to create lead' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, leads });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch leads' }, { status: 500 });
  }
}
