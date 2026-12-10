import { AuthOptions } from 'next-auth'
import Github from 'next-auth/providers/github'

export const authOptions: AuthOptions = {
  providers: [
    Github({
      clientId: process.env.GITHUB_ID || "",
      clientSecret: process.env.GITHUB_SECRET || "",
      profile(profile) {
        return {
          id: profile.id.toString(),
          name: profile.name || profile.login,
          email: profile.email,
          image: profile.avatar_url
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user}) {
      if (user) {
        token.id = user.id
      }
      return token
    },

    async session({ session, token}) {
      if (session.user) {
        session.user.id = token.id as string
      }

      return session
    }
  }
}