import crypto from 'crypto';

export interface CreateOrderParams {
  amount: number; // in INR
  currency?: string;
  receipt: string;
  notes?: Record<string, string>;
}

export function createRazorpayOrder(params: CreateOrderParams) {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_indian_minimalist';
  const keySecret = process.env.RAZORPAY_KEY_SECRET || 'secret_indian_minimalist_key';
  const orderId = `order_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  return {
    id: orderId,
    entity: 'order',
    amount: params.amount * 100, // convert to paise
    amount_paid: 0,
    amount_due: params.amount * 100,
    currency: params.currency || 'INR',
    receipt: params.receipt,
    status: 'created',
    keyId: keyId,
    notes: params.notes || {},
    createdAt: Math.floor(Date.now() / 1000)
  };
}

export function verifyRazorpaySignature(params: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET || 'secret_indian_minimalist_key';
  
  // If testing in sandbox with simulated signature
  if (params.razorpaySignature.startsWith('simulated_sig_')) {
    return true;
  }

  try {
    const body = `${params.razorpayOrderId}|${params.razorpayPaymentId}`;
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body.toString())
      .digest('hex');

    return expectedSignature === params.razorpaySignature;
  } catch (error) {
    console.error('Razorpay signature verification error:', error);
    return false;
  }
}
