import { PrismaClient } from '@prisma/client'
import { PrismaNeon } from '@prisma/adapter-neon'
import fs from 'fs'
import path from 'path'
import JSON5 from 'json5'

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  const db = JSON5.parse(fs.readFileSync(path.join(process.cwd(), 'db.json5'), 'utf8'))

  // 1. Артисты
  for (const artist of db.artists) {
    await prisma.artist.upsert({
      where: { id: artist.id },
      update: {},
      create: {
        id: artist.id,
        name: artist.name,
        image: artist.image,
        bio: artist.bio,
        genres: artist.genres,
        country: artist.country,
        members: artist.members,
        website: artist.website,
        socials: artist.socials,
        monthlyListeners: artist.monthlyListeners,
        followers: artist.followers,
      },
    })
  }

  // 2. Альбомы
  for (const album of db.albums) {
    await prisma.album.upsert({
      where: { id: album.id },
      update: {},
      create: {
        id: album.id,
        title: album.title,
        artistId: album.artistId,
        image: album.image,
        year: album.year,
        description: album.description,
      },
    })
  }

  // 3. Треки
  for (const track of db.tracks) {
    await prisma.track.upsert({
      where: { id: track.id },
      update: {},
      create: {
        id: track.id,
        title: track.title,
        artistId: track.artistId,
        albumId: track.albumId,
        listeners: track.listeners,
        duration: track.duration,
        image: track.image,
        audio: track.audio,
      },
    })
  }

  console.log('Seed completed')
}

main()
  .catch((e) => {
    console.error('Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })