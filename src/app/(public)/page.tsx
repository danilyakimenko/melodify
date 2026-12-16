import { getTracks } from '@/src/services/tracks/getTracks'

import { UnauthorizedPrompt } from '@/src/features/UnauthorizedPrompt'
import { getServerSession } from 'next-auth'
import { TrackGrid } from '@/src/features/TrackGrid'

export default async function Page() {
  const tracks = await getTracks()
  const session = await getServerSession()

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="container mx-auto px-4 pt-10 md:px-8">
        {session ? <TrackGrid initialTracks={tracks} /> : <UnauthorizedPrompt />}
      </div>
    </main>
  )
}