import { getTracks } from '@/src/shared/api/getTracks'
import { TracksPlayer } from '@/src/features/TracksPlayer'
import { UnauthorizedPrompt } from '@/src/shared/ui/UnauthorizedPrompt'
import { getServerSession } from 'next-auth'

export default async function Page() {
  const tracks = await getTracks()
  const session = await getServerSession()

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      {session ? <TracksPlayer tracks={tracks} /> : <UnauthorizedPrompt />}
    </main>
  )
}