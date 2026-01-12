import { NextResponse } from 'next/server'

// Mock pricing data - in a real application, this would come from a database
const PRICING_DATA = {
  propertyTypes: {
    home: 100000,
    office: 150000,
    restaurant: 200000
  },
  packages: {
    standard: 1,
    premium: 1.5,
    luxury: 2
  },
  rooms: {
    'Living Room': 50000,
    'Kitchen': 80000,
    'Bedroom': 60000,
    'Bathroom': 40000,
    'Dining Room': 30000
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const {
      propertyType,
      size,
      rooms,
      package: selectedPackage
    } = body

    // Validate inputs
    if (!propertyType || !size || !rooms || !selectedPackage) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Calculate base price based on property type
    const basePrice = PRICING_DATA.propertyTypes[propertyType as keyof typeof PRICING_DATA.propertyTypes] || 100000

    // Calculate size factor
    const sizeFactor = parseFloat(size) || 1000

    // Calculate room costs
    let roomCost = 0
    if (Array.isArray(rooms)) {
      roomCost = rooms.reduce((total, room) => {
        return total + (PRICING_DATA.rooms[room as keyof typeof PRICING_DATA.rooms] || 0)
      }, 0)
    }

    // Get package multiplier
    const packageMultiplier = PRICING_DATA.packages[selectedPackage as keyof typeof PRICING_DATA.packages] || 1

    // Calculate final estimate
    // Formula: (Base price + Size factor) + Room costs * Package multiplier
    const estimate = ((basePrice + (sizeFactor * 100)) + roomCost) * packageMultiplier

    return NextResponse.json({ estimate: Math.round(estimate) })
  } catch (error) {
    console.error('Estimate calculation error:', error)
    return NextResponse.json(
      { error: 'Failed to calculate estimate' },
      { status: 500 }
    )
  }
}