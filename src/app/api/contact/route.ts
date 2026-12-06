import { NextResponse } from "next/server";

interface InquiryPayload {
  name?: string;
  email?: string;
  whatsapp?: string;
  websiteType?: string;
  budget?: string;
  description?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const whatsapp = body.whatsapp?.trim() ?? "";
    const websiteType = body.websiteType?.trim() ?? "";
    const budget = body.budget?.trim() ?? "";
    const description = body.description?.trim() ?? "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const digitsCount = whatsapp.replace(/\D/g, "").length;
    if (digitsCount < 7) {
      return NextResponse.json(
        { error: "Please provide a valid WhatsApp number." },
        { status: 400 }
      );
    }

    if (description.length < 15) {
      return NextResponse.json(
        { error: "Please share a brief description of your project (at least 15 characters)." },
        { status: 400 }
      );
    }

    // Log structured inquiry on server (ready to wire to Resend / Formspree / DB in production)
    console.info("[Atelier & Pixels Inquiry]", {
      receivedAt: new Date().toISOString(),
      name,
      email,
      whatsapp,
      websiteType,
      budget,
      descriptionLength: description.length,
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you. Your project inquiry has been received.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
