export async function getTallyResponses(formId: string) {
  const res = await fetch(
    `https://api.tally.so/forms/${formId}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TALLY_API_KEY}`,
      },
      cache: 'no-store',
    }
  )

  if (!res.ok) {
    throw new Error('Failed to fetch Tally responses')
  }

  return res.json()
}
