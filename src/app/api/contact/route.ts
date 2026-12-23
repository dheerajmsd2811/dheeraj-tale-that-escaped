import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  website?: string; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;

    // Silent honeypot trap for automated spam bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: 'Message received.' });
    }

    const name = body.name?.trim() ?? '';
    const email = body.email?.trim() ?? '';
    const phone = body.phone?.trim() ?? '';
    const service = body.service?.trim() || 'General Inquiry';
    const message = body.message?.trim() ?? '';

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your full name (at least 2 characters).' },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }
    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: 'Please share a brief message (at least 10 characters).' },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'dheerajmsd2404@gmail.com';
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

    if (resendKey) {
      const mailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${service} — ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nSubject: ${service}\n\n${message}`,
        }),
      });
      if (!mailRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              'Email service temporarily rejected delivery. Please email dheerajmsd2404@gmail.com directly.',
          },
          { status: 502 }
        );
      }
      return NextResponse.json({
        ok: true,
        delivered: true,
        message: 'Your message has been delivered to Dheeraj Kumar.',
      });
    }

    // Honest non-secret server preview response when RESEND_API_KEY isn't configured in env
    return NextResponse.json({
      ok: true,
      delivered: false,
      message:
        'Inquiry validated and recorded in local preview mode (configure RESEND_API_KEY to dispatch live email to dheerajmsd2404@gmail.com).',
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
