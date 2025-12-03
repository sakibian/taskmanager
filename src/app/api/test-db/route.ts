import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    // Debug: Check what key is being used
    console.log('Environment check:', {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL,
      keyLength: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length,
      keyStart: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 20),
      keyEnd: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(-20)
    })
    
    // Simple health check
    const { data, error } = await supabase
      .from('profiles')
      .select('count')
      .single()
    
    if (error) {
      return NextResponse.json({
        success: false,
        error: error.message,
        debug: {
          envUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
          keyLength: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length,
          keyStart: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 20),
          keyEnd: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(-20)
        }
      }, { status: 500 })
    }
    
    return NextResponse.json({
      success: true,
      message: 'Database connection successful',
      data: data,
      debug: {
        envUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
        keyLength: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length,
        keyStart: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 20),
        keyEnd: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(-20)
      }
    })
  } catch (err) {
    return NextResponse.json({
      success: false,
      error: 'Internal server error',
      details: err
    }, { status: 500 })
  }
}