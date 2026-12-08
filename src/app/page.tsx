import { getTracks } from '@/src/shared/api/getTracks'
import { TracksPlayer } from '@/src/features/TracksPlayer'


export default async function Page() {
 const tracks = await getTracks()

  return (
    <main className="pt-5 bg-gray-700 min-h-screen">
      <div className="container mx-auto">
          <TracksPlayer tracks={tracks} />
      </div>
    </main>
  )
}
