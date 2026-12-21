import { Plus } from 'lucide-react'

interface Props {
  className?: string,
}

export const AddTrackToPlaylistButton = ({ className }:Props) => {
  return (
    <button
      className='flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white'
      title="Добавить в плейлист"
    >
      <Plus size={20} />
    </button>
  )
}