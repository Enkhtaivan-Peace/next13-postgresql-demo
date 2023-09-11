import { signJwtAccessToken } from "a/common/jwt/jwt"
import prisma from "a/common/prisma/prisma"
import bcrypt from 'bcrypt'
export async function POST( req ) {
    const body = await req.json()
    const user = await prisma.user.findFirst({
        where: {
            email: body.username,
        }
    })
    const hashedPassword = await bcrypt.compare(body.password, user.password)
    if(user && hashedPassword) {
        const { password, ...userWithoutPass } = user
        const accessToken = signJwtAccessToken(userWithoutPass)
        const result = {
            ...userWithoutPass,
            accessToken
        } 
        return new Response(JSON.stringify(result))
    }
    return new Response(JSON.stringify(null))
}