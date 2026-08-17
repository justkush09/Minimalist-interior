import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      fullName,
      email,
      phone,
      address,
      city,
      homeType,
      selectedRooms,
      selectedStyle,
      selectedBudget,
      uploadedPhotos,
    } = body;

    if (!fullName || !email || !phone || !homeType || !selectedRooms) {
      return NextResponse.json({ success: false, error: 'Missing required consultation details' }, { status: 400 });
    }

    // 1. Find or create user
    let user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      user = await prisma.user.create({
        data: { name: fullName, email, phone },
      });
    }

    // 2. Create Consultation Record
    const consultation = await prisma.consultation.create({
      data: {
        userId: user.id,
        customerName: fullName,
        customerEmail: email,
        customerPhone: phone,
        address: address || null,
        city: city || null,
        homeType,
        selectedRooms: JSON.stringify(selectedRooms),
        style: selectedStyle || 'Indian Minimalist',
        budget: selectedBudget || 'Standard',
        priceAmount: 4999,
        status: 'PAYMENT PENDING',
      },
    });

    // 3. Save Uploaded Images Metadata if provided
    if (uploadedPhotos && Array.isArray(uploadedPhotos) && uploadedPhotos.length > 0) {
      for (const photo of uploadedPhotos) {
        await prisma.uploadedImage.create({
          data: {
            consultationId: consultation.id,
            roomType: photo.roomType || 'General Room',
            angle: photo.angleTitle || 'Main View',
            imageUrl: photo.dataUrl || 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace',
          },
        });
      }
    }

    return NextResponse.json({
      success: true,
      consultationId: consultation.id,
      amount: consultation.priceAmount,
    });
  } catch (error) {
    console.error('Error creating consultation:', error);
    return NextResponse.json({ success: false, error: 'Failed to create consultation record' }, { status: 500 });
  }
}
