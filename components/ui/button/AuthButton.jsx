'use client'
import { signIn, signOut, useSession } from "next-auth/react"
export function AuthButton() {
  const { data: session } = useSession()

  if(session?.user) {
      return (
        <div className='flex gap-4 ml-auto'>
            <p className='text-sky-600'>{ session.user.name }</p>
            <button className='text-red-600' onClick={signOut}>Sign out</button>
        </div>
      )
  }
  return (
    <button className='text-green-600 ml-auto' onClick={signIn}>Sign in</button>
  )
}