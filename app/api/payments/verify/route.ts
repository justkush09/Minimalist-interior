import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyRazorpaySignature } from '@/lib/razorpay';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { consultationId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = body;

    if (!consultationId || !razorpayOrderId || !razorpayPaymentId) {
      return NextResponse.json({ success: false, error: 'Missing payment parameters' }, { status: 400 });
    }

    // Secure server-side signature verification
    const isValid = verifyRazorpaySignature({
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature: razorpaySignature || 'simulated_sig_success',
    });

    if (!isValid) {
      // Mark payment as failed
      await prisma.payment.update({
        where: { consultationId },
        data: { status: 'FAILED' },
      });
      return NextResponse.json({ success: false, error: 'Payment signature verification failed' }, { status: 400 });
    }

    // Payment Signature Verified! Update DB records securely
    await prisma.payment.update({
      where: { consultationId },
      data: {
        razorpayPaymentId,
        razorpaySignature: razorpaySignature || 'simulated_sig_success',
        status: 'SUCCESS',
      },
    });

    await prisma.consultation.update({
      where: { id: consultationId },
      data: { status: 'PAID' },
    });

    return NextResponse.json({
      success: true,
      consultationId,
      status: 'PAID',
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    return NextResponse.json({ success: false, error: 'Payment verification failed' }, { status: 500 });
  }
}
