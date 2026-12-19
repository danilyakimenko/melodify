import { PrismaAdapter } from '@next-auth/prisma-adapter'
import { prisma } from '@/src/shared/lib/prisma'
import { AuthOptions } from 'next-auth'
import Github from 'next-auth/providers/github'

export const authOptions: AuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'database' },
  providers: [
    Github({
      clientId: process.env.GITHUB_ID || '',
      clientSecret: process.env.GITHUB_SECRET || '',
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id
      }
      return session
    },
  },
}