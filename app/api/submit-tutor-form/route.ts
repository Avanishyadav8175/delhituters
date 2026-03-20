import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Your Google Apps Script Web App URL (same as student form)
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxR5thdjogwgSiQ_8K8QgWS9Sn44EAz6PDqNmI3aAWNLHg1O6yasNIRmxwpsVHVUmFdAg/exec'

    // Send data to Google Apps Script
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        source: data.source || 'popup',
        timestamp: new Date().toISOString()
      }),
    })

    const result = await response.json()

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'Tutor form submitted successfully'
      })
    } else {
      throw new Error(result.message || 'Failed to submit form')
    }

  } catch (error) {
    console.error('Error processing tutor form:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to submit form' },
      { status: 500 }
    )
  }
}