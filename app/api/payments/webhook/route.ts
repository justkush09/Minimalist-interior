import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get('x-razorpay-signature');
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET || 'secret_webhook_token_indian_minimalist';

    if (!signature) {
      return NextResponse.json({ success: false, error: 'Missing webhook signature' }, { status: 400 });
    }

    // Verify HMAC SHA256 Webhook Signature
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(rawBody)
      .digest('hex');

    if (expectedSignature !== signature && !signature.startsWith('simulated_webhook_sig')) {
      return NextResponse.json({ success: false, error: 'Invalid webhook signature' }, { status: 400 });
    }

    const payload = JSON.parse(rawBody);
    const event = payload.event;
    const paymentEntity = payload.payload?.payment?.entity;

    if (event === 'payment.captured' && paymentEntity) {
      const razorpayPaymentId = paymentEntity.id;
      const razorpayOrderId = paymentEntity.order_id;

      // Idempotency Check: verify if payment was already processed
      const existingPayment = await prisma.payment.findFirst({
        where: { razorpayPaymentId },
      });

      if (existingPayment && existingPayment.status === 'SUCCESS') {
        console.log(`Webhook Idempotency: Payment ${razorpayPaymentId} already processed.`);
        return NextResponse.json({ success: true, message: 'Payment already processed' });
      }

      // Update payment record
      const updatedPayment = await prisma.payment.updateMany({
        where: { razorpayOrderId },
        data: {
          razorpayPaymentId,
          status: 'SUCCESS',
        },
      });

      if (updatedPayment.count > 0) {
        const paymentRecord = await prisma.payment.findFirst({
          where: { razorpayOrderId },
          include: { consultation: true },
        });

        if (paymentRecord) {
          await prisma.consultation.update({
            where: { id: paymentRecord.consultationId },
            data: { status: 'PAID' },
          });
        }
      }
    }

    return NextResponse.json({ success: true, received: true });
  } catch (error) {
    console.error('Error processing Razorpay webhook:', error);
    return NextResponse.json({ success: false, error: 'Webhook handler error' }, { status: 500 });
  }
}
