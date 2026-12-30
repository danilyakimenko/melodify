'use server'


import { getUserById } from '@/src/services/user/getUserById'

export const getUserCreatedAt = async (id: string): Promise<Date | null> => {
  const user = await getUserById(id)

  return user?.createdAt ?? null
}