import { NextResponse } from 'next/server';
import { newsletterSchema } from '@/lib/validations';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate
    const result = newsletterSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const { email } = result.data;

    // Insert into Supabase — handle duplicate gracefully
    const { error: dbError } = await supabase
      .from('newsletter_subscribers')
      .insert({ email });

    if (dbError) {
      // Check if it's a unique constraint violation (duplicate email)
      if (dbError.code === '23505') {
        return NextResponse.json(
          { error: 'You\'re already subscribed! Thanks for being a loyal follower.' },
          { status: 409 }
        );
      }

      console.error('Newsletter subscription error:', dbError);
      return NextResponse.json(
        { error: 'Failed to subscribe. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Successfully subscribed to the newsletter!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Newsletter error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
