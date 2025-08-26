import { NextResponse } from "next/server";
// The client you created from the Server-Side Auth instructions
import { supabaseServerClient } from "@/utils/supabase/server";
import { getUser } from "@/utils/server/get-user";

import { prisma } from "@/utils/prisma"

const getNameFromEmail = function(email: string) {
  return email.split('@')[0] || 'no name'
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  // if "next" is in param, use it as the redirect URL
  let next = searchParams.get("next") ?? "/";
  if (!next.startsWith("/")) {
    // if "next" is not a relative URL, use the default
    next = "/";
  }

  if (code) {
    const supabase = await supabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);


    if (!error) {
    //   const supabaseUser = await getUser()
    // const { email , id } = supabaseUser
    // const fullName = getNameFromEmail(email || '')

    // await prisma.user.create({
    //   data: {
    //     id,
    //     fullName,
    //     email: email || ''
    //   }
    // })
      const forwardedHost = request.headers.get("x-forwarded-host"); // original origin before load balancer
      const isLocalEnv = process.env.NODE_ENV === "development";
      if (isLocalEnv) {
        // we can be sure that there is no load balancer in between, so no need to watch for X-Forwarded-Host
        return NextResponse.redirect(`${origin}${next}`);
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`);
      } else {
        return NextResponse.redirect(`${origin}${next}`);
      }
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`);
}
