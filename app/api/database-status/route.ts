import { NextResponse } from 'next/server'
import { PlotDatabase } from '@/lib/database'

export async function GET() {
  try {
    // Get sold plots using async method
    const soldPlots = await PlotDatabase.getSoldPlots()
    
    return NextResponse.json({
      success: true,
      // Only what the marketplace needs; buyers' emails and wallets stay private.
      soldPlots: soldPlots.map((p) => ({ id: p.id, isSold: p.isSold, rentalEndDate: p.rentalEndDate })),
      totalSold: soldPlots.length,
      availablePlots: 48 - soldPlots.length
    })
  } catch (error) {
    console.error('Database status: Error:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to get database status',
      soldPlots: [],
      totalSold: 0,
      availablePlots: 47
    })
  }
}
