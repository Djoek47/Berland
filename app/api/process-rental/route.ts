import { NextRequest, NextResponse } from 'next/server'
import { PlotDatabase } from '@/lib/database'
import { stripe } from '@/lib/stripe'
import { claimStripeSession, releaseStripeSession } from '@/lib/processed-sessions'

// Fallback for when the Stripe webhook can't reach the site (localhost). It no longer trusts anything
// the browser says: it asks Stripe whether the session was paid and takes the plot, wallet and term
// from the session itself. Each session is applied once, whichever of this route or the webhook runs first.
export async function POST(request: NextRequest) {
  try {
    const { sessionId } = await request.json()
    if (typeof sessionId !== 'string' || !sessionId.startsWith('cs_')) {
      return NextResponse.json({ error: 'Missing checkout session' }, { status: 400 })
    }
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    if (session.payment_status !== 'paid') {
      return NextResponse.json({ error: 'Payment not completed' }, { status: 402 })
    }
    const m = session.metadata ?? {}
    const plotId = Number(m.plotId)
    const userAddress = m.userAddress
    const rentalTerm = (m.selectedTerm || 'monthly') as 'monthly' | 'quarterly' | 'yearly'
    const isRenewal = m.isRenewal === 'true'
    const userEmail = session.customer_email || session.customer_details?.email || ''
    if (!Number.isInteger(plotId) || !userAddress || !['monthly', 'quarterly', 'yearly'].includes(rentalTerm)) {
      return NextResponse.json({ error: 'Session is missing rental details' }, { status: 400 })
    }

    if (!(await claimStripeSession(session.id))) {
      return NextResponse.json({ success: true, alreadyProcessed: true, plotId })
    }
    try {
      if (isRenewal) {
        await PlotDatabase.extendPlotRental(plotId, rentalTerm)
      } else {
        if (await PlotDatabase.isPlotSold(plotId)) {
          // Someone else got the plot between checkout and payment: needs a refund by hand.
          console.error('Process rental: plot already sold, refund needed for session', session.id)
          return NextResponse.json({ error: 'Plot already taken; you will be refunded' }, { status: 409 })
        }
        await PlotDatabase.markPlotAsSold(plotId, userAddress, userEmail, rentalTerm)
      }
    } catch (e) {
      await releaseStripeSession(session.id)
      throw e
    }
    return NextResponse.json({ success: true, plotId, rentalTerm, isRenewal })
  } catch (error) {
    console.error('Process rental: Error:', error)
    return NextResponse.json({ error: 'Failed to process rental' }, { status: 500 })
  }
}
