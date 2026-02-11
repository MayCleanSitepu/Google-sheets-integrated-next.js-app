import { NextResponse } from 'next/server'
import { getTallyResponses } from '@/lib/tally'

export async function GET() {
  try {
    const formId = process.env.FORM_ID

    if (!formId) {
      throw new Error('FORM_ID is not defined')
    }

    const data = await getTallyResponses(formId)

    return NextResponse.json(data)

  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Failed to fetch from Tally' },
      { status: 500 }
    )
  }
}
