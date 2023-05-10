'use client'
import { AuthRequiredError } from "a/lib/exceptions"
export default function Home() {
  const session = 'server - ees ireh session'
  // build хийх үед алдаа гарч болзошгүй үүнээс болоод
  if(!session) {
    throw new AuthRequiredError()
  }
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
        Home page shuu
    </main>
  )
}
