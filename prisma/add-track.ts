import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaNeon } from '@prisma/adapter-neon'

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL!,
})
const prisma = new PrismaClient({ adapter })

async function main() {
  // Создаём артиста (если ещё нет)
  const artist = await prisma.artist.upsert({
    where: { id: '7' },
    update: {},
    create: {
      id: '7',
      name: 'Kenshi Yonezu',
    },
  })

  // Создаём альбом (если ещё нет)
  const album = await prisma.album.upsert({
    where: { id: '7' },
    update: {},
    create: {
      id: '7',
      title: 'Iris Out',
      artistId: artist.id,
    },
  })

  // Теперь создаём трек
  await prisma.track.create({
    data: {
      title: 'Iris Out',
      audio: '/audio/Iris_Out.mp3',
      artistId: artist.id,
      albumId: album.id,
      canvasUrl: '/canvas/Iris_Out.mp4',
      duration: '2:31',
      image: '/images/Iris_Out.jpg',
      listeners: 900000,
    },
  })
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())