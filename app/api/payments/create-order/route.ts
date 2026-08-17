import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createRazorpayOrder } from '@/lib/razorpay';

export async function POST(req: Request) {
  try {
    const { consultationId } = await req.json();

    if (!consultationId) {
      return NextResponse.json({ success: false, error: 'Consultation ID is required' }, { status: 400 });
    }

    const consultation = await prisma.consultation.findUnique({
      where: { id: consultationId },
    });

    if (!consultation) {
      return NextResponse.json({ success: false, error: 'Consultation record not found' }, { status: 404 });
    }

    // Generate Razorpay Order
    const orderData = createRazorpayOrder({
      amount: consultation.priceAmount,
      receipt: `receipt_${consultation.id}`,
      notes: { consultationId: consultation.id, customerName: consultation.customerName },
    });

    // Create or update Payment record
    await prisma.payment.upsert({
      where: { consultationId: consultation.id },
      create: {
        consultationId: consultation.id,
        razorpayOrderId: orderData.id,
        amount: consultation.priceAmount,
        status: 'PENDING',
      },
      update: {
        razorpayOrderId: orderData.id,
        amount: consultation.priceAmount,
        status: 'PENDING',
      },
    });

    return NextResponse.json({
      success: true,
      order: orderData,
      keyId: orderData.keyId,
    });
  } catch (error) {
    console.error('Error creating payment order:', error);
    return NextResponse.json({ success: false, error: 'Failed to create payment order' }, { status: 500 });
  }
}
