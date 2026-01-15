import { NextRequest, NextResponse } from 'next/server'
import { getFeeRecipient } from '@/lib/solana'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const mintAddress = searchParams.get('mintAddress')

    if (!mintAddress) {
      return NextResponse.json(
        { success: false, error: 'Missing mint address' },
        { status: 400 }
      )
    }

    const feeRecipient = await getFeeRecipient(mintAddress)

    if (!feeRecipient) {
      return NextResponse.json(
        { success: false, error: 'Could not find fee recipient. Make sure this is a valid pump.fun token.' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      feeRecipient,
    })
  } catch (error) {
    console.error('Error in verify API:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
