
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const artist = searchParams.get('artist')
  const name = searchParams.get('name')

  if (!artist || !name) {
    return NextResponse.json({ error: 'Missing params' }, { status: 400 })
  }

  // 1. Точный поиск
  const res = await fetch(
    `https://lrclib.net/api/get?artist_name=${encodeURIComponent(artist)}&track_name=${encodeURIComponent(name)}`,
    { headers: { 'Lrclib-Client': 'Melodify v1.0.0 (https://your-site.com)' } }
  )

  if (res.ok) {
    const data = await res.json()
    // Если есть syncedLyrics — отдаём как есть
    if (data.syncedLyrics) return NextResponse.json(data)
    // Если только plainLyrics — тоже отдаём, но без syncedLyrics
    if (data.plainLyrics) return NextResponse.json(data)
  }

  // 2. Fallback: поиск
  const searchRes = await fetch(
    `https://lrclib.net/api/search?q=${encodeURIComponent(`${artist} ${name}`)}`,
    { headers: { 'Lrclib-Client': 'Melodify v1.0.0 (https://your-site.com)' } }
  )

  if (searchRes.ok) {
    const results = await searchRes.json()

    // Сначала ищем с syncedLyrics
    const withSynced = results.find((r: any) => r.syncedLyrics)
    if (withSynced) return NextResponse.json(withSynced)

    // Если нет — ищем с plainLyrics
    const withPlain = results.find((r: any) => r.plainLyrics)
    if (withPlain) return NextResponse.json(withPlain)
  }

  return NextResponse.json({ error: 'Not found' }, { status: 404 })
}