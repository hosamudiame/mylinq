import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sendWelcomeEmail } from "@/lib/resend";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    
    if (!error && data.user) {
      const user = data.user;
      const username = user.user_metadata?.username;
      const welcomeSent = user.user_metadata?.welcome_sent;

      if (username && !welcomeSent) {
        // Send welcome email
        await sendWelcomeEmail({ to: user.email!, username });
        
        // Mark as sent in metadata
        await supabase.auth.updateUser({
          data: { welcome_sent: true }
        });
      }

      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
