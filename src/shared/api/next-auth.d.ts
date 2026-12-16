import NextAuth, { DefaultSession } from "next-auth"

declare module "next-auth" {
  /**
   * Расширяем объект сессии, чтобы включить id
   */
  interface Session {
    user: {
      id: string
    } & DefaultSession["user"]
  }

  /**
   * Расширяем объект пользователя (возвращается из authorize или profile)
   */
  interface User {
    id: string
  }
}

declare module "next-auth/jwt" {
  /**
   * Расширяем JWT токен
   */
  interface JWT {
    id: string
  }
}