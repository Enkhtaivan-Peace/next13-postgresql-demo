import NextAuth from "next-auth/next";
import GoogleProvider from "next-auth/providers/google";
import prisma from "a/common/prisma/prisma";
export const authOptions = {
  providers: [
      GoogleProvider({
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          authorization: {
            params: {
              prompt: "consent",
              access_type: "offline",
              response_type: "code"
            }
          },
      })
  ],
  callbacks: {
    async signIn({ account, profile }) {
      try {
        const res = await prisma.user.create({ 
          data: { email: profile.email, name: profile.name } 
          // console.log('ene yu we', account, profile)
        })
        return true
      } catch(e) {
          console.log(e)
          return false
      }
    },
    async redirect({ url, baseUrl }) {
      return baseUrl
    },
    async session({ session, user, token }) {
      return session
    },
  },
}
const handler = (req, res) => NextAuth(req, res, authOptions);

export { handler as GET, handler as POST };