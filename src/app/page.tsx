
import { getTracks } from '@/src/shared/api/getTracks'
import { TrackCard } from '@/src/features/TrackCard/TrackCard'

export default async function Page() {
 const tracks = await getTracks()

  return (
    <main className="pt-5 bg-gray-700 min-h-screen">
      <div className="container mx-auto">
        <div className="grid grid-cols-7 gap-2">
          {tracks.map((track) => (
            <TrackCard track={track} key={track.id} />
          ))}
        </div>
      </div>
    </main>
  )
}
