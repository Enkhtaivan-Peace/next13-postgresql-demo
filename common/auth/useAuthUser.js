'use client'
import { useSession } from "next-auth/react";

function useAuthUser() {
    const { data:session } = useSession()

    return {
        session
    }
}
export default useAuthUser