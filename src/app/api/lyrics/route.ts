import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const artist = searchParams.get('artist')
  const name = searchParams.get('name')

  const res = await fetch(
    `https://lrclib.net/api/get?artist_name=${encodeURIComponent(artist!)}&track_name=${encodeURIComponent(name!)}`,
    {
      headers: {
        'Lrclib-Client': 'Melodify v1.0.0 (https://your-site.com)',
      },
    }
  )

  if (!res.ok) {
    return NextResponse.json({ error: 'Not found' }, { status: res.status })
  }

  const data = await res.json()
  return NextResponse.json(data)
}