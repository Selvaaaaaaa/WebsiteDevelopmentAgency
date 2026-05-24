import { NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validations';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate with Zod
    const result = contactFormSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, email, phone, service, budget, message } = result.data;

    // Insert into Supabase
    const { error: dbError } = await supabase
      .from('contact_submissions')
      .insert({
        name,
        email,
        phone: phone || null,
        service,
        budget,
        message,
      });

    if (dbError) {
      console.error('Supabase insert error:', dbError);
      // Don't fail entirely if DB insert fails — still try to send email
    }

    // Send email via Resend
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || 'hello@pixelforgestudio.com';

    if (resendApiKey && resendApiKey !== 'your_resend_api_key') {
      try {
        const { Resend } = await import('resend');
        const resend = new Resend(resendApiKey);

        await resend.emails.send({
          from: 'PixelForge Studio <onboarding@resend.dev>',
          to: contactEmail,
          subject: `New Project Inquiry from ${name}`,
          html: `
            <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <h2 style="color: #6366F1;">New Project Inquiry</h2>
              <hr style="border: 1px solid #eee;" />
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
              <p><strong>Service:</strong> ${service}</p>
              <p><strong>Budget:</strong> ${budget}</p>
              <h3 style="color: #6366F1;">Project Description</h3>
              <p style="background: #f9f9f9; padding: 16px; border-radius: 8px;">${message}</p>
              <hr style="border: 1px solid #eee;" />
              <p style="color: #999; font-size: 12px;">Sent from PixelForge Studio website contact form</p>
            </div>
          `,
        });
      } catch (emailError) {
        console.error('Resend email error:', emailError);
        // Email failure shouldn't break the submission
      }
    }

    return NextResponse.json(
      { message: 'Contact form submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
