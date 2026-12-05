import { Button } from '@/src/shared/ui/kit/Button'
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from '@/src/shared/ui/kit/Card'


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
      imgSrc: '3.jpg',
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
  ];

  return (
    <main className="pt-5 bg-gray-700 min-h-screen">
      <div className="container mx-auto">
        <div className="grid grid-cols-5 gap-10">
          {tracks.map((track) => {
            const { id, title, imgSrc, listeners, duration, author } = track

            return (
              <Card className="relative mx-auto w-full max-w-sm pt-0" key={id}>
                <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
                <img
                  src={imgSrc}
                  alt="Event cover"
                  className="relative z-20 aspect-video w-full object-cover"
                />
                <CardHeader>
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>
                    <p>Id: {id}</p>
                    <p>Listeners: {listeners}</p>
                    <p>Duration: {duration}</p>
                    <p>Author: {author}</p>
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button className="w-full">Play</Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </main>
  )
}
