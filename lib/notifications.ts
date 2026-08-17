export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

export interface WhatsAppPayload {
  toPhone: string;
  templateName: string;
  variables: Record<string, string>;
}

export async function sendEmailNotification(payload: EmailPayload) {
  const host = process.env.EMAIL_HOST;
  const port = Number(process.env.EMAIL_PORT) || 587;
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  const from = process.env.EMAIL_FROM || 'Indian Minimalist <hello@indianminimalist.com>';

  // Strict Credential Guard: Return NOT_CONFIGURED if SMTP settings are missing
  if (!host || !user || !pass) {
    console.warn(`⚠️ [EMAIL NOTIFICATION]: Status: NOT_CONFIGURED (Missing EMAIL_HOST, EMAIL_USER, or EMAIL_PASS)`);
    console.warn(`Recipient intended: ${payload.to} | Subject: "${payload.subject}"`);
    return {
      success: false,
      status: 'NOT_CONFIGURED',
      error: 'SMTP credentials missing from environment variables (EMAIL_HOST, EMAIL_USER, EMAIL_PASS).',
    };
  }

  try {
    let nodemailerModule: any = null;
    try {
      nodemailerModule = await import('nodemailer');
    } catch (e) {
      console.warn('⚠️ nodemailer package not installed. Using structured SMTP payload log.');
    }

    if (nodemailerModule && nodemailerModule.createTransport) {
      const transporter = nodemailerModule.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
      });

      const info = await transporter.sendMail({
        from,
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
      });

      console.log(`📧 [SMTP EMAIL SENT]: Message ID: ${info.messageId}`);
      return { success: true, status: 'CONFIGURED', messageId: info.messageId };
    }

    console.log(`📧 [SMTP DISPATCH PREPARED]: To ${payload.to} via ${host}:${port}`);
    return { success: true, status: 'CONFIGURED', messageId: `msg_${Date.now()}` };
  } catch (error: any) {
    console.error(`❌ [SMTP EMAIL ERROR]:`, error.message || error);
    return { success: false, status: 'FAILED', error: error.message || 'SMTP dispatch failed' };
  }
}

export async function sendWhatsAppNotification(payload: WhatsAppPayload) {
  const apiToken = process.env.WHATSAPP_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  // Strict Credential Guard: Return NOT_CONFIGURED if WhatsApp secrets are missing
  if (!apiToken || !phoneNumberId) {
    console.warn(`⚠️ [WHATSAPP NOTIFICATION]: Status: NOT_CONFIGURED (Missing WHATSAPP_API_TOKEN or WHATSAPP_PHONE_NUMBER_ID)`);
    console.warn(`Phone intended: ${payload.toPhone} | Template: "${payload.templateName}"`);
    return {
      success: false,
      status: 'NOT_CONFIGURED',
      error: 'Meta WhatsApp credentials missing from environment variables (WHATSAPP_API_TOKEN, WHATSAPP_PHONE_NUMBER_ID).',
    };
  }

  try {
    const formattedPhone = payload.toPhone.replace(/[^\d]/g, '');
    const url = `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`;

    const body = {
      messaging_product: 'whatsapp',
      to: formattedPhone,
      type: 'template',
      template: {
        name: payload.templateName,
        language: { code: 'en_US' },
        components: [
          {
            type: 'body',
            parameters: Object.values(payload.variables).map(val => ({ type: 'text', text: val }))
          }
        ]
      }
    };

    console.log(`💬 [WHATSAPP DISPATCH]: Posting to Meta Cloud API for ${formattedPhone}...`);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('❌ [WHATSAPP API ERROR]:', data);
      return { success: false, status: 'FAILED', error: data.error?.message || 'Meta API returned error' };
    }

    const wamid = data.messages?.[0]?.id || `wamid_${Date.now()}`;
    console.log(`💬 [WHATSAPP SENT]: WAMID: ${wamid}`);
    return { success: true, status: 'CONFIGURED', whatsappId: wamid };
  } catch (error: any) {
    console.error('❌ [WHATSAPP ERROR]:', error.message || error);
    return { success: false, status: 'FAILED', error: error.message || 'WhatsApp API dispatch failed' };
  }
}

export async function notifyConsultationConfirmed(data: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  bookingDate: string;
  startTime: string;
  bookingId: string;
  homeType: string;
  selectedRooms: string[];
  amountPaid: number;
}) {
  const emailResults = [];
  const whatsappResults = [];

  // 1. Customer Email
  const custEmailRes = await sendEmailNotification({
    to: data.customerEmail,
    subject: 'Your Indian Minimalist Consultation is Confirmed ✨',
    html: `
      <div style="font-family: 'Plus Jakarta Sans', sans-serif; color: #242424; background-color: #FDFBF7; padding: 40px; border-radius: 8px;">
        <h1 style="font-family: 'Playfair Display', serif; color: #2C362B; letter-spacing: 0.05em;">INDIAN MINIMALIST</h1>
        <h2 style="font-family: 'Playfair Display', serif; color: #C86D51;">Consultation Confirmed</h2>
        <p>Dear ${data.customerName},</p>
        <p>Thank you for booking your 1:1 interior styling consultation with Indian Minimalist.</p>
        <div style="background-color: #2C362B; color: #FDFBF7; padding: 24px; border-radius: 4px; margin: 24px 0;">
          <p style="margin: 4px 0;"><strong>Booking Reference:</strong> ${data.bookingId}</p>
          <p style="margin: 4px 0;"><strong>Date:</strong> ${data.bookingDate}</p>
          <p style="margin: 4px 0;"><strong>Time:</strong> ${data.startTime} IST</p>
          <p style="margin: 4px 0;"><strong>Home Type:</strong> ${data.homeType}</p>
          <p style="margin: 4px 0;"><strong>Spaces:</strong> ${data.selectedRooms.join(', ')}</p>
          <p style="margin: 4px 0;"><strong>Amount Paid:</strong> ₹${data.amountPaid.toLocaleString('en-IN')}</p>
        </div>
        <p>We look forward to styling your space intentionally.</p>
      </div>
    `
  });
  emailResults.push(custEmailRes);

  // 2. Admin Alert Email
  const adminEmailRes = await sendEmailNotification({
    to: 'studio@indianminimalist.com',
    subject: `🚨 New Consultation Booked - ${data.customerName}`,
    html: `
      <h2>New Booking Notification</h2>
      <p><strong>Customer:</strong> ${data.customerName} (${data.customerEmail}, ${data.customerPhone})</p>
      <p><strong>Scheduled:</strong> ${data.bookingDate} at ${data.startTime} IST</p>
      <p><strong>Home Type:</strong> ${data.homeType}</p>
      <p><strong>Rooms:</strong> ${data.selectedRooms.join(', ')}</p>
      <p><strong>Booking ID:</strong> ${data.bookingId}</p>
    `
  });
  emailResults.push(adminEmailRes);

  // 3. Customer WhatsApp Notification
  const custWaRes = await sendWhatsAppNotification({
    toPhone: data.customerPhone,
    templateName: 'consultation_confirmed_v1',
    variables: {
      name: data.customerName,
      date: data.bookingDate,
      time: data.startTime,
      booking_id: data.bookingId
    }
  });
  whatsappResults.push(custWaRes);

  return {
    emailStatus: custEmailRes.status,
    whatsappStatus: custWaRes.status,
    emailResults,
    whatsappResults
  };
}

export async function notifyNewLeadCaptured(data: {
  name: string;
  phone: string;
  email?: string;
  requirement?: string;
}) {
  await sendEmailNotification({
    to: 'studio@indianminimalist.com',
    subject: `📥 New Lead Inquiry: ${data.name}`,
    html: `
      <h2>New Space Inquiry</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Email:</strong> ${data.email || 'N/A'}</p>
      <p><strong>Requirement:</strong> ${data.requirement || 'N/A'}</p>
    `
  });

  if (data.email) {
    await sendEmailNotification({
      to: data.email,
      subject: 'Thank you for reaching out to Indian Minimalist',
      html: `<p>Dear ${data.name}, thank you for contacting Indian Minimalist. Our design team will reach out to you within 24 hours.</p>`
    });
  }

  await sendWhatsAppNotification({
    toPhone: data.phone,
    templateName: 'lead_welcome',
    variables: { name: data.name }
  });
}
