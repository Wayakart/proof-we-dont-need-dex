import { NextRequest, NextResponse } from 'next/server'
import { writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { mintAddress, walletAddress, metadata } = body

    if (!mintAddress || !walletAddress || !metadata) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create data directory if it doesn't exist
    const dataDir = join(process.cwd(), 'data')
    try {
      mkdirSync(dataDir, { recursive: true })
    } catch (e) {
      // Directory already exists
    }

    // Save metadata to JSON file
    const data = {
      mintAddress,
      walletAddress,
      metadata,
      timestamp: new Date().toISOString(),
    }

    const filePath = join(dataDir, `${mintAddress}.json`)
    writeFileSync(filePath, JSON.stringify(data, null, 2))

    return NextResponse.json({
      success: true,
      message: 'Metadata saved successfully',
      savedTo: filePath,
    })
  } catch (error) {
    console.error('Error in update API:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
