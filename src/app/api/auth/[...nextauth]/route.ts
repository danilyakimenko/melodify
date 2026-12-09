import NextAuth from "next-auth"
import { authOptions } from '@/src/shared/api/authOptions'

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }