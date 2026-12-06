import Image from 'next/image'
import { getTracks } from '@/src/shared/api/getTracks'

export default async function Page() {
 const tracks = await getTracks()

  return (
    <main className="pt-5 bg-gray-700 min-h-screen">
      <div className="container mx-auto">
        <div className="grid grid-cols-7 gap-2">
          {tracks.map((track) => {
            const { id, title, author,  image, audio } = track

            return (
              <div className="w-50 flex flex-col items-center p-3 h-full gap-2 rounded-md hover:bg-gray-500" key={id}>
                <Image className="rounded-md w-40 h-40 object-cover"  src={image} width={160} height={160} alt="" />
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
