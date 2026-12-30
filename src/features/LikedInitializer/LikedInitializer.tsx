'use client'

import { useEffect } from 'react'
import { useLikedStore } from '@/src/services/liked/useLikedStore'

interface Props {
  likedTracksIds: string[]
}

export const LikedInitializer = ({
  likedTracksIds,
}: Props) => {
  const setLikedTracksIds = useLikedStore((s) => s.setLikedTracksIds)

  useEffect(() => {
    setLikedTracksIds(likedTracksIds)
  }, [likedTracksIds, setLikedTracksIds])

  return null
}