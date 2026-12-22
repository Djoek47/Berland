import { NextRequest, NextResponse } from 'next/server'
import { stripe, calculateAmount } from '@/lib/stripe'
import { PlotDatabase } from '@/lib/database'
import { getFaberplotPrice } from '@/lib/plot-prices'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { plotId: rawPlotId, plotName, selectedTerm, userEmail, userAddress, isRenewal, currentEndDate, plotImage } = body
    // The price always comes from the server's price table; anything the browser sends is ignored.
    const plotId = Number(rawPlotId)
    if (!Number.isInteger(plotId) || plotId < 1 || plotId > 47) {
      return NextResponse.json({ error: 'Invalid plot' }, { status: 400 })
    }
    const monthlyRent = getFaberplotPrice(plotId)
    if (userAddress && !/^0x[0-9a-fA-F]{40}$/.test(userAddress)) {
      return NextResponse.json({ error: 'Invalid wallet address' }, { status: 400 })
    }

    // Enhanced validation
    if (!plotName || typeof plotName !== 'string' || plotName.length > 80) {
      console.error('Checkout: Missing required fields:', { plotId, plotName, monthlyRent })
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate rental term
    if (selectedTerm && !['monthly', 'quarterly', 'yearly'].includes(selectedTerm)) {
      console.error('Checkout: Invalid rental term:', selectedTerm)
      return NextResponse.json(
        { error: 'Invalid rental term' },
        { status: 400 }
      )
    }

    // Check if plot is already sold (for new rentals)
    const isSold = PlotDatabase.isPlotSoldSync(plotId)
    console.log(`Checkout: Plot ${plotId} sold status:`, isSold)
    console.log(`Checkout: All sold plots:`, PlotDatabase.getSoldPlotsSync())
    
    if (!isRenewal && isSold) {
      console.error('Checkout: Plot already sold:', plotId)
      return NextResponse.json(
        { error: 'Plot is already sold' },
        { status: 400 }
      )
    }

    // Validate wallet address for new rentals
    if (!isRenewal && !userAddress) {
      console.error('Checkout: Missing wallet address for new rental')
      return NextResponse.json(
        { error: 'Wallet address is required for new rentals' },
        { status: 400 }
      )
    }

    // Validate email format
    if (userEmail && !userEmail.includes('@')) {
      console.error('Checkout: Invalid email format:', userEmail)
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Use provided selectedTerm or default to monthly for renewals
    const term = selectedTerm || 'monthly'

    // Calculate the amount in cents
    const amount = calculateAmount(monthlyRent, term)

    // Use provided plot image or generate based on plot ID
    const imageUrl = plotImage || (plotId % 8 === 0 ? "/images/faberge-eggs/crystal-amber.jpeg" :
                      plotId % 8 === 1 ? "/images/faberge-eggs/amber-glow.png" :
                      plotId % 8 === 2 ? "/images/faberge-eggs/ruby-red.png" :
                      plotId % 8 === 3 ? "/images/faberge-eggs/emerald-green.png" :
                      plotId % 8 === 4 ? "/images/faberge-eggs/bronze-glow.png" :
                      plotId % 8 === 5 ? "/images/faberge-eggs/rose-quartz.jpeg" :
                      plotId % 8 === 6 ? "/images/faberge-eggs/sapphire-blue.png" :
                      "/images/faberge-eggs/fire-opal.png")

    // Ensure image URL starts with / and is properly formatted
    const formattedImageUrl = imageUrl.startsWith('/') ? imageUrl : `/${imageUrl}`
    
    // Create full image URL for Stripe
    const fullImageUrl = `${request.nextUrl.origin}${formattedImageUrl}`

    console.log('Checkout: Creating session with metadata:', { plotId, plotName, selectedTerm: term, userAddress, amount, imageUrl: formattedImageUrl, fullImageUrl })
    
    // Create Stripe checkout session with error handling for images
    let session
    try {
      session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: isRenewal ? `${plotName} - Renewal` : `${plotName} - ${term} rental`,
                description: isRenewal ? `Renewal for ${plotName} on ${term} basis` : `Rental for ${plotName} on ${term} basis`,
                images: [fullImageUrl],
                metadata: {
                  plotId: plotId.toString(),
                  plotName,
                  selectedTerm: term,
                  monthlyRent: monthlyRent.toString(),
                  isRenewal: isRenewal ? 'true' : 'false',
                  currentEndDate: currentEndDate || '',
                  userAddress: userAddress || '', // Ensure userAddress is included
                },
              },
              unit_amount: amount,
            },
            quantity: 1,
          },
        ],
        mode: 'payment', // Changed from subscription to payment for immediate processing
        success_url: `${request.nextUrl.origin}/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}&plot_id=${plotId}&renewal=${isRenewal ? 'true' : 'false'}&term=${term}`,
        cancel_url: isRenewal ? `${request.nextUrl.origin}/dashboard?canceled=true` : `${request.nextUrl.origin}/faberplot/${plotId}?canceled=true`,
        customer_email: userEmail,
        // Add custom text and styling
        custom_text: {
          submit: {
            message: isRenewal 
              ? `One payment that extends ${plotName} by ${term === 'monthly' ? '1 month' : term === 'quarterly' ? '3 months' : '12 months'}. Nothing renews automatically.`
              : `One payment for ${term === 'monthly' ? '1 month' : term === 'quarterly' ? '3 months' : '12 months'} of ${plotName}. Nothing renews automatically; you can renew from your dashboard.`,
          },
        },
        metadata: {
          plotId: plotId.toString(),
          plotName,
          selectedTerm: term,
          monthlyRent: monthlyRent.toString(),
          isRenewal: isRenewal ? 'true' : 'false',
          currentEndDate: currentEndDate || '',
          userAddress: userAddress || '', // Ensure userAddress is included
        },
      })
    } catch (stripeError) {
      console.error('Checkout: Stripe session creation failed:', stripeError)
      
      // If the error is related to images, try without images
      if (stripeError && typeof stripeError === 'object' && 'message' in stripeError && 
          typeof stripeError.message === 'string' && stripeError.message.includes('image')) {
        console.log('Checkout: Retrying without images due to image error')
        session = await stripe.checkout.sessions.create({
          payment_method_types: ['card'],
          line_items: [
            {
              price_data: {
                currency: 'usd',
                product_data: {
                  name: isRenewal ? `${plotName} - Renewal` : `${plotName} - ${term} rental`,
                  description: isRenewal ? `Renewal for ${plotName} on ${term} basis` : `Rental for ${plotName} on ${term} basis`,
                  // Remove images array to avoid image loading issues
                  metadata: {
                    plotId: plotId.toString(),
                    plotName,
                    selectedTerm: term,
                    monthlyRent: monthlyRent.toString(),
                    isRenewal: isRenewal ? 'true' : 'false',
                    currentEndDate: currentEndDate || '',
                    userAddress: userAddress || '',
                  },
                },
                unit_amount: amount,
              },
              quantity: 1,
            },
          ],
          mode: 'payment',
          success_url: `${request.nextUrl.origin}/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}&plot_id=${plotId}&renewal=${isRenewal ? 'true' : 'false'}&term=${term}`,
          cancel_url: isRenewal ? `${request.nextUrl.origin}/dashboard?canceled=true` : `${request.nextUrl.origin}/faberplot/${plotId}?canceled=true`,
          customer_email: userEmail,
          custom_text: {
            submit: {
              message: isRenewal 
                ? `One payment that extends ${plotName} by ${term === 'monthly' ? '1 month' : term === 'quarterly' ? '3 months' : '12 months'}. Nothing renews automatically.`
                : `One payment for ${term === 'monthly' ? '1 month' : term === 'quarterly' ? '3 months' : '12 months'} of ${plotName}. Nothing renews automatically; you can renew from your dashboard.`,
            },
          },
          metadata: {
            plotId: plotId.toString(),
            plotName,
            selectedTerm: term,
            monthlyRent: monthlyRent.toString(),
            isRenewal: isRenewal ? 'true' : 'false',
            currentEndDate: currentEndDate || '',
            userAddress: userAddress || '',
          },
        })
      } else {
        throw stripeError
      }
    }

    console.log('Checkout: Session created successfully:', session.id)
    return NextResponse.json({ sessionId: session.id, url: session.url })

  } catch (error) {
    console.error('Checkout: Error creating session:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
