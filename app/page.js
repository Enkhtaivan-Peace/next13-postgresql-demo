
import { authOptions } from "a/common/auth/auth"
import { AuthRequiredError } from "a/common/error/exceptions"
import { getServerSession } from "next-auth"
export default async function HomePage() {
  const session = await getServerSession(authOptions)
  console.log('session', session)
  // for protected server pages
  // if(!session) {
  //   throw new AuthRequiredError()
  // }
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
        Home page shuu
    </main>
  )
}
