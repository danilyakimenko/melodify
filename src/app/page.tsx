import { Button } from '@/src/shared/ui/kit/Button'
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from '@/src/shared/ui/kit/Card'
import Image from 'next/image'


export default function Page() {


  const tracks = [
    {
      id: 1,
      title: 'Neon Skyline',
      imgSrc: '/1.jpg',
      listeners: '2 145 320',
      duration: '3:42',
      author: 'Aurora Waves',
    },
    {
      id: 2,
      title: 'Midnight Drive',
      imgSrc: '/2.jpg',
      listeners: '1 870 005',
      duration: '4:15',
      author: 'Lunar Echo',
    },
    {
      id: 3,
      title: 'Golden Hour',
      imgSrc: '/3.jpg',
      listeners: '5 320 780',
      duration: '3:28',
      author: 'Solar Bloom',
    },
    {
      id: 4,
      title: 'Ocean of Stars',
      imgSrc: '/4.jpg',
      listeners: '987 640',
      duration: '5:02',
      author: 'Cosmic Tide',
    },
    {
      id: 5,
      title: 'Velvet Thunder',
      imgSrc: '/5.jpg',
      listeners: '3 402 190',
      duration: '3:56',
      author: 'Nova Pulse',
    },
    {
      id: 6,
      title: 'Neon Skyline',
      imgSrc: '/1.jpg',
      listeners: '2 145 320',
      duration: '3:42',
      author: 'Aurora Waves',
    },
    {
      id: 7,
      title: 'Midnight Drive',
      imgSrc: '/2.jpg',
      listeners: '1 870 005',
      duration: '4:15',
      author: 'Lunar Echo',
    },
    {
      id: 8,
      title: 'Golden Hour',
      imgSrc: '/3.jpg',
      listeners: '5 320 780',
      duration: '3:28',
      author: 'Solar Bloom',
    },
    {
      id: 9,
      title: 'Ocean of Stars',
      imgSrc: '/4.jpg',
      listeners: '987 640',
      duration: '5:02',
      author: 'Cosmic Tide',
    },
    {
      id: 10,
      title: 'Velvet Thunder',
      imgSrc: '/5.jpg',
      listeners: '3 402 190',
      duration: '3:56',
      author: 'Nova Pulse',
    },
  ];

  return (
    <main className="pt-5 bg-gray-700 min-h-screen">
      <div className="container mx-auto">
        <div className="grid grid-cols-7 gap-2">
          {tracks.map((track) => {
            const { id, title, imgSrc,  author } = track

            return (
              <div className="w-50 flex flex-col items-center p-3 h-full gap-2 rounded-md hover:bg-gray-500" key={id}>
                <Image className="rounded-md w-40 h-40 object-cover"  src={imgSrc} width={160} height={160} alt="" />
                <div className="flex flex-col items-start w-full gap-2 cursor-pointer">
                <h2>{title}</h2>
                <h3>{author}</h3>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}
