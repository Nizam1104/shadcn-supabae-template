import { NextResponse, NextRequest } from "next/server";
import { supabaseServerClient } from "@/utils/supabase/server";

import { prisma } from "@/utils/prisma"

export async function POST(req: NextRequest) {
  try {
    const { email, password, fullName } = await req.json()

    if(!email || !password || !fullName) {
      return NextResponse.json({ error: 'Full name, Email and password are required' }, { status: 400 })
    }

    const supabase = await supabaseServerClient()

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: process.env.NEXT_PUBLIC_URL + '/auth/callback'
      }
    })

    await prisma.user.create({
      data: {
        id: data.user?.id || '',
        fullName,
        email
      }
    })

    if(error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ data }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to register' }, { status: 400 })
  }
}
